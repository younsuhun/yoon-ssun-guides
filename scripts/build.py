"""Build the AI archive from the editor's Korean Markdown form."""
import argparse
import hashlib
from collections import Counter
from html import escape
from pathlib import Path
import os
import re
import shutil

from jinja2 import Environment, FileSystemLoader
from markupsafe import Markup
import yaml

ROOT = Path(__file__).resolve().parents[1]
HEADINGS = ["이런 문제라면", "원리 그림", "설치", "쓰는 법", "막히는 곳과 푼 방법",
            "제작자 숫자", "내가 재 본 결과", "쓰기 전에 꼭 볼 것", "공식 자료 링크"]
FIELDS = {"slug":"주소", "title":"제목", "ai":"AI", "topic":"주제", "problem":"문제",
          "solution":"해결", "date":"업데이트", "read":"읽는시간", "source":"공식", "kind":"원리",
          "before":"원리전", "after":"원리후", "term":"용어", "bundle_prompt":"묶음설치프롬프트"}
LEGACY_LINKS = {"caveman", "ponytail", "graphify"}


AI_NAMES = {
    "gpt": "ChatGPT", "챗gpt": "ChatGPT", "챗지피티": "ChatGPT", "chatgpt": "ChatGPT",
    "클로드": "Claude", "claude": "Claude", "클로드코드": "Claude Code", "claudecode": "Claude Code",
}


def tags(value, *, ai=False):
    values = value if isinstance(value, list) else str(value or "").split(",")
    labels = [str(v).strip() for v in values if v and str(v).strip()]
    if ai:
        labels = [AI_NAMES.get("".join(v.lower().split()), v) for v in labels]
    return list(dict.fromkeys(labels))


def read_part(text, path):
    front = re.fullmatch(r"---\n(.*?)\n---\n(.*)", text, re.S)
    if not front:
        raise ValueError(f"{path.name}: 파일 맨 위 설정을 --- 두 줄 사이에 넣으세요.")
    data = yaml.safe_load(front[1])
    g = {key: str(data.get(name) or "") for key, name in FIELDS.items()}
    g["show_date"] = data.get("상단날짜표시", True)
    g["ai"] = tags(data.get("AI"), ai=True)
    g["topic"] = tags(data.get("주제"))
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", g["slug"]):
        raise ValueError(f"{path.name}: 주소에 영문 소문자, 숫자, 붙임표를 사용하세요.")
    if not all(g[k] for k in ("title","ai","topic","problem","solution")):
        raise ValueError(f"{path.name}: 제목, AI, 주제, 문제, 해결, 공식 출처를 확인하세요.")
    if g["source"] and not g["source"].startswith("https://"):
        raise ValueError(f"{path.name}: 공식 자료의 https 주소를 입력하세요.")
    parts = re.split(r"^## (.+?)\s*$", front[2], flags=re.M)
    body = {name: text.strip() for name, text in zip(parts[1::2], parts[2::2])}
    unknown = set(body) - set(HEADINGS + ["공통 주의", "원리가 뭐냐면요?"])
    g["html_sections"] = data.get("본문형식") == "HTML 섹션"
    if unknown and not g["html_sections"]:
        raise ValueError(f"{path.name}: 양식의 소제목을 확인하세요: {unknown}")
    g["search_terms"] = ", ".join(tags(data.get("검색어")))
    g["body"] = body
    personal_results = body.get("내가 재 본 결과", "")
    g["sections"] = [
        (index, "원리가 뭐냐면요?" if index == 2 and "원리가 뭐냐면요?" in body else name) for index, name in enumerate(HEADINGS, 1)
        if name != "내가 재 본 결과" or personal_results not in ("", "측정 후 추가 예정")
    ]
    steps = [name for name in ["설치","쓰는 법"] if body.get(name)]
    g["step_numbers"] = {name:i for i,name in enumerate(steps,1)}
    g["steps"] = len(steps)
    g["times"] = {"설치":data.get("설치시간"), "쓰는 법":data.get("사용시간")}
    g["prompt"] = data.get("프롬프트") or (
        f"{g['title']}를 처음 쓰는 사람입니다. 공식 자료({g['source']})에서 설치 조건과 현재 명령어를 확인해 주세요. "
        "먼저 내 운영체제와 입력창을 확인하고, 명령어마다 어디에 입력하는지 알려 주세요. "
        "파일이나 질문이 외부로 전송되는 설정은 설명하고 내 선택을 기다려 주세요. "
        "설치와 첫 사용을 한 단계씩 진행하고, 마지막에는 성공 여부를 확인할 방법을 알려 주세요. "
        "직접 실행할 수 없다면 내가 보내는 실제 결과를 보고 판단해 주세요.")
    if g["html_sections"]:
        g["sections"] = list(enumerate(body, 1))
        g["steps"] = int(data.get("단계수", 0))
    return g


def guide(path):
    chunks = path.read_text().split("\n# 도구별 안내\n")
    article, *tools = [read_part(chunk, path) for chunk in chunks]
    article["tools"] = tools
    if tools:
        article["steps"] = sum(tool["steps"] for tool in tools)
    for tool in tools or [article]:
        if not tool["source"]:
            raise ValueError(f"{path.name}: 공식 자료 주소를 입력하세요.")
    article["keywords"] = " ".join([
        article["title"], article["problem"], article["solution"], *article["ai"], *article["topic"],
        *(word for word, name in AI_NAMES.items() if name in article["ai"]),
        *(tool["title"] for tool in tools), *(tool["problem"] for tool in tools),
        str(article.get("search_terms", "")),
    ])
    return article


def render_body(text):
    lines = iter(text.splitlines())
    html = []
    for line in lines:
        if line.startswith("```"):
            for command in lines:
                if command == "```":
                    break
                if command.strip():
                    html.append('<div class="cmd"><code>' + escape(command) +
                                '</code><button class="copy" data-copy>복사</button></div>')
        elif "|" in line and line.split("|")[0].strip() == "증상":
            rows = []
            for row in lines:
                if "|" not in row:
                    break
                if row.startswith("---"):
                    continue
                cells = "".join("<td>"+escape(c.strip())+"</td>" for c in row.split("|"))
                rows.append("<tr>"+cells+"</tr>")
            html.append('<div class="scroll"><table><thead><tr><th>증상</th><th>원인</th><th>해결</th>'
                        '</tr></thead><tbody>'+"".join(rows)+"</tbody></table></div>")
        elif line.strip():
            html.append("<p>"+re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escape(line))+"</p>")
    return Markup("\n".join(html))


def build():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://localhost:8000")
    parser.add_argument("--offline", action="store_true")
    parser.add_argument("--out", type=Path, default=ROOT/"dist")
    args = parser.parse_args()
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    shutil.copytree(ROOT/"assets", out/"assets", dirs_exist_ok=True)
    origin = args.url.rstrip("/")
    site = yaml.safe_load((ROOT/"_data/site.yml").read_text())
    guides = [guide(p) for p in sorted((ROOT/"_guides").glob("*.md"))]
    by_slug = {g["slug"]:g for g in guides}
    if len(guides) != len(by_slug):
        raise ValueError("같은 주소를 가진 가이드가 있습니다.")
    guides.sort(key=lambda g:g["date"], reverse=True)
    aliases = {}
    for article in guides:
        names = set()
        for tool in article["tools"]:
            name = tool["slug"]
            if name in names:
                raise ValueError(f"한 글 안에서 도구 주소가 겹칩니다: {name}")
            names.add(name)
            if article["slug"] == "token-3" and name in LEGACY_LINKS:
                aliases[name] = article
    if set(aliases) & set(by_slug):
        raise ValueError("기존 DM 주소와 새 가이드의 주소가 겹칩니다.")
    env = Environment(loader=FileSystemLoader(ROOT/"layouts"), autoescape=True)
    template = env.get_template("page.html")
    counts = {key: Counter(tag for g in guides for tag in g[key]) for key in ("ai", "topic")}
    preset = tags(site.get("ai_tags"), ai=True)
    ai_names = list(dict.fromkeys(preset + sorted(counts["ai"])))
    ai_counts = [(tag, counts["ai"][tag]) for tag in ai_names]

    def page(route, mode, title, desc, g=None):
        folder = out/route
        folder.mkdir(parents=True,exist_ok=True)

        def link(target):
            path = os.path.relpath(out/target, folder)
            return path + ("/index.html" if args.offline else "/")

        slug = g["slug"] if g else "archive"
        og = f"share-{slug}.png"
        if not (out/"assets"/og).exists():
            og = "share-archive.png"
        rendered = template.render(
            site=site, guides=guides, mode=mode, title=title, desc=desc, g=g,
            origin=origin, canonical=origin+"/"+(route+"/" if route else ""), og=og,
            analytics=site["analytics_token"] if not args.offline and origin.startswith("https:") else "",
            ai_counts=ai_counts, topic_counts=sorted(counts["topic"].items()), link=link,
            asset=lambda name:os.path.relpath(out/"assets"/name,folder)+"?v="+hashlib.md5((out/"assets"/name).read_bytes()).hexdigest()[:8],
            render_body=render_body, related=[x for x in guides if x!=g][:2])
        (folder/"index.html").write_text(rendered, encoding="utf-8")
    page("", "home",site["title"],site["subline"])
    page("guides","list","가이드 목록",site["subline"])
    for g in guides:
        page("guides/"+g["slug"], "guide",g["title"],g["solution"],g)
    for alias, article in aliases.items():
        folder = out/"guides"/alias
        folder.mkdir(parents=True, exist_ok=True)
        route = article["slug"]
        target = f"../{route}/" + ("index.html" if args.offline else "") + f"#{alias}"
        canonical = escape(f"{origin}/guides/{route}/", quote=True)
        title = escape(article["title"])
        description = escape(article["solution"], quote=True)
        image = escape(f"{origin}/assets/share-token-3.png", quote=True)
        (folder/"index.html").write_text(
            f'<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>{title}</title>'
            f'<meta property="og:title" content="{title}"><meta property="og:description" content="{description}">'
            f'<meta property="og:image" content="{image}"><link rel="canonical" href="{canonical}">'
            f'<meta http-equiv="refresh" content="0;url={target}"></head><body>'
            f'<a href="{target}">{title} · {alias} 읽기</a></body></html>')
    print(f"{len(guides)}편과 가이드 목록을 생성했습니다.")

if __name__ == "__main__":
    build()
