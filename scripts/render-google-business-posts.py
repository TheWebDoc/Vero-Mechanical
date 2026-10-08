"""Render the approval pack without changing the website or posting to Google."""
import base64
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "deliverables/google-business-winter"
data = json.loads((DEST / "posts.json").read_text())
seo = json.loads((ROOT / "artifacts/vero-mechanical/src/lib/seo-pages.json").read_text())
valid_paths = {p["path"] for p in seo["pages"]}
assert 5 <= len(data["posts"]) <= 10
assert len({p["id"] for p in data["posts"]}) == len(data["posts"])

def esc(value):
    return html.escape(str(value), quote=True)

images = {}
for key, photo in data["photos"].items():
    path = ROOT / photo["path"]
    assert path.is_file(), path
    images[key] = "data:image/jpeg;base64," + base64.b64encode(path.read_bytes()).decode()

cards = []
md = [
    f'# {data["business"]}: Google Business Profile winter drafts',
    f'\n**{data["status"]}**',
    '\nEight educational Update posts for winter 2026–2027. Suggested dates are flexible.',
    '\n## Approval and publication notes',
    *["- " + note for note in data["approvalNotes"]],
    '\n## Post drafts',
]
for post in data["posts"]:
    assert post["path"] in valid_paths, post["path"]
    assert len(post["body"]) <= 1500, post["id"]
    assert not any(term in post["body"].lower() for term in (
        "$", "discount", "129", "125", "northeast", "south-east", "southeast",
        "five-star", "5-star", "guarantee", "24/7",
    )), post["id"]
    photo = data["photos"][post["photo"]]
    url = seo["siteUrl"].rstrip("/") + post["path"]
    paragraphs = "".join(f"<p>{esc(p)}</p>" for p in post["body"].split("\n\n"))
    cards.append(f"""
    <article id="post-{post['id']}">
      <div class="photo"><img src="{images[post['photo']]}" alt="{esc(photo['alt'])}"></div>
      <div class="content">
        <div class="meta">DRAFT {post['id']:02d} · {esc(post['service'])}</div>
        <h2>{esc(post['title'])}</h2>
        <p class="timing">{esc(post['timing'])}</p>
        <div class="copy">{paragraphs}</div>
        <p class="label">Google post type: {esc(data['postType'])} · {len(post['body'])} characters</p>
        <a class="button" href="{esc(url)}">{esc(data['button'])}</a>
        <p class="url">{esc(url)}</p>
        <details><summary>Photo and source notes</summary>
          <p>Photo: {esc(photo['path'])}</p><p>{esc(photo['note'])}</p>
          <p>Content source: {esc(post['source'])}</p>
        </details>
        <p class="approval">Approval: ☐ Copy &nbsp; ☐ Photo &amp; consent &nbsp; ☐ Link &nbsp; ☐ Timing</p>
      </div>
    </article>""")
    md.extend([
        f"\n### {post['id']}. {post['title']}",
        f"\nSuggested timing: {post['timing']}",
        "\n**Copy to paste into the post:**",
        "\n" + post["body"],
        f"\n**Button:** {data['button']}\n\n**Service link:** {url}",
        f"\n**Photo:** `{photo['path']}` — {photo['note']}",
        f"\n**Source:** {post['source']}",
        f"\n**Body characters:** {len(post['body'])}",
        "\nApproval: [ ] Copy [ ] Photo and consent [ ] Link [ ] Timing",
    ])

document = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vero Mechanical — Winter Google Business Profile drafts</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f5f7;color:#202a38;font:16px/1.65 system-ui,sans-serif}
main{max-width:1050px;margin:auto;padding:36px 24px}header{margin-bottom:28px}
h1{font-size:36px;line-height:1.2;margin:12px 0}h2{font-size:25px;line-height:1.3;margin:10px 0}
.badge,.meta{font-size:12px;font-weight:700;letter-spacing:1px;color:#a33328}
.notes{background:white;padding:24px;border:1px solid #dfe3e9;border-radius:12px}
.notes h2{font-size:21px}li{margin-bottom:10px}
article{background:white;border:1px solid #dfe3e9;border-radius:12px;overflow:hidden;margin:26px 0;display:grid;grid-template-columns:300px 1fr}
.photo{background:#e6e9ed}.photo img{width:100%;height:auto;display:block}
.content{padding:26px}.timing,.label,.url,details,.approval{font-size:13px;color:#576274}
.timing{margin-top:0}.copy{white-space:normal}.copy p{margin:15px 0}
.button{display:inline-block;background:#203b60;color:white;text-decoration:none;border-radius:6px;padding:9px 18px;font-weight:600}
.url{overflow-wrap:anywhere}summary{cursor:pointer}.approval{border-top:1px solid #e6e9ed;padding-top:16px}
footer{font-size:13px;color:#576274}
@media(max-width:720px){main{padding:24px 14px}h1{font-size:29px}article{display:block}.photo img{max-height:280px;object-fit:contain}.content{padding:20px}}
@media print{body{background:white}main{padding:0}article{break-inside:avoid;display:block}.photo img{max-height:160px;width:auto}.button{color:#203b60;background:white;padding:0}details{display:none}}
</style></head><body><main>
<header><div class="badge">FOR APPROVAL · NOT PUBLISHED</div>
<h1>Winter Google Business Profile posts</h1>
<p>Vero Mechanical · Winter 2026–2027 · Eight ready-to-review drafts</p>
<p>Use only the post body in Google; headings, timing and source notes are editorial guidance.
Add the supplied photo and select the <strong>Learn more</strong> button with the listed service URL.</p></header>
<section class="notes"><h2>Before approving</h2><ul>""" + "".join(
    f"<li>{esc(note)}</li>" for note in data["approvalNotes"]
) + "</ul></section>" + "".join(cards) + """
<footer>Prepared October 8, 2026 from the supplied meeting notes and current website service and blog content.
Original photos remain in attached_assets. This file embeds the images for offline review.
No Google account was connected, and no content was published or scheduled.</footer>
</main></body></html>"""

(DEST / "winter-posts-approval.html").write_text(document)
(DEST / "winter-posts-copy.md").write_text("\n".join(md) + "\n")
print(f"Validated and rendered {len(data['posts'])} drafts with {len(images)} supplied photos.")
for post in data["posts"]:
    print(f"Post {post['id']}: {len(post['body'])} characters; {post['path']}")
