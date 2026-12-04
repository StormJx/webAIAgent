#!/usr/bin/env python3
"""用网站截图生成演示文稿。对话录屏页先留空位，视频到位后再替换。"""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Emu, Inches, Pt

ROOT = Path(__file__).resolve().parents[1]
ASSETS = Path("/tmp/shot/ppt")
OUT = ROOT / "docs" / "meta-docs-qa.pptx"

NAVY = RGBColor(0x0D, 0x15, 0x30)
BLUE = RGBColor(0x33, 0x70, 0xFF)
INK = RGBColor(0x10, 0x13, 0x1A)
MUTED = RGBColor(0x5C, 0x67, 0x7D)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
PALE = RGBColor(0xF4, 0xF7, 0xFC)
LINE = RGBColor(0xE6, 0xE9, 0xF0)


def set_run(run, size, bold, color, font="PingFang SC"):
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = font
    rpr = run._r.get_or_add_rPr()
    for tag in ("a:latin", "a:ea", "a:cs"):
        el = rpr.find(qn(tag))
        if el is None:
            el = rpr.makeelement(qn(tag), {})
            rpr.append(el)
        el.set("typeface", font)


def add_text(slide, left, top, width, height, text, size, bold, color, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    frame = box.text_frame
    frame.word_wrap = True
    frame.auto_size = None
    p = frame.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    set_run(run, size, bold, color)
    return box


def paint(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def blank(prs):
    return prs.slides.add_slide(prs.slide_layouts[6])


def footer(slide, page, total):
    add_text(slide, 0.6, 7.12, 8, 0.28, "Meta 文档答疑员", 11, False, MUTED)
    add_text(slide, 10.4, 7.12, 2.3, 0.28, f"{page} / {total}", 11, False, MUTED, PP_ALIGN.RIGHT)


def picture_contain(slide, path, left_in, top_in, max_w_in, max_h_in):
    from PIL import Image

    with Image.open(path) as img:
        w, h = img.size
    if w / h > max_w_in / max_h_in:
        width = Inches(max_w_in)
        height = Emu(int(width * h / w))
    else:
        height = Inches(max_h_in)
        width = Emu(int(height * w / h))
    x = Inches(left_in) + int((Inches(max_w_in) - width) / 2)
    y = Inches(top_in) + int((Inches(max_h_in) - height) / 2)
    slide.shapes.add_picture(str(path), x, y, width, height)


def build():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    prs.core_properties.title = "Meta 文档答疑员"
    prs.core_properties.author = "Jay"
    total = 9

    slide = blank(prs)
    paint(slide, NAVY)
    add_text(slide, 0.8, 2.15, 11.5, 0.9, "Meta 文档答疑员", 48, True, WHITE)
    add_text(
        slide,
        0.8,
        3.2,
        11,
        1.2,
        "在飞书里核对 Meta 官方文档，回答带官方链接。\n网页可以先免费体验 5 条已验收问答，不需要登录。",
        20,
        False,
        RGBColor(0xC3, 0xCD, 0xE8),
    )
    add_text(slide, 0.8, 6.5, 8, 0.4, "演示文稿  ·  对话录屏页待替换", 14, False, RGBColor(0x9D, 0xAA, 0xC9))

    slide = blank(prs)
    paint(slide, WHITE)
    add_text(slide, 0.6, 0.38, 12, 0.5, "两条使用路径", 28, True, INK)
    cards = [
        ("网页免费体验", "不登录，每台浏览器 5 条。\n只回答已经验收的 FAQ，并附官方链接。\n不上传问题，不调用模型。\n次数以后可以换成账号接口，现在留空。"),
        ("飞书机器人", "完整入口。后台是本机 Hermes，模型用 DeepSeek。\n会现查 Meta 开发者文档、WhatsApp Help Center 和广告帮助中心。\n方案、退款、个案诊断转人工。"),
    ]
    for i, (title, body) in enumerate(cards):
        x = 0.6 + i * 6.3
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.3), Inches(5.9), Inches(4.6))
        shape.fill.solid()
        shape.fill.fore_color.rgb = PALE
        shape.line.fill.background()
        add_text(slide, x + 0.35, 1.55, 5.2, 0.5, title, 22, True, BLUE)
        add_text(slide, x + 0.35, 2.3, 5.2, 3.2, body, 18, False, INK)
    footer(slide, 2, total)

    slide = blank(prs)
    paint(slide, WHITE)
    add_text(slide, 0.55, 0.28, 8, 0.42, "网站首页", 26, True, INK)
    add_text(slide, 8.4, 0.34, 4.4, 0.36, "先体验，或直接加飞书机器人", 14, False, MUTED, PP_ALIGN.RIGHT)
    picture_contain(slide, ASSETS / "hero.png", 0.7, 0.9, 11.9, 6.0)
    footer(slide, 3, total)

    slide = blank(prs)
    paint(slide, WHITE)
    add_text(slide, 0.55, 0.28, 12, 0.42, "免费体验：问到已验收问答", 26, True, INK)
    add_text(slide, 0.55, 0.72, 12, 0.32, "例如「模板都有哪些类型」。右上角会少 1 条，回答里带官方链接。", 14, False, MUTED)
    picture_contain(slide, ASSETS / "trial-answer.png", 2.3, 1.15, 8.7, 5.8)
    footer(slide, 4, total)

    slide = blank(prs)
    paint(slide, WHITE)
    add_text(slide, 0.55, 0.28, 12, 0.42, "5 条用完，引导到飞书", 26, True, INK)
    add_text(slide, 0.55, 0.72, 12, 0.32, "输入关掉。继续问官方文档，走飞书机器人。网页不做支付，也没有会员登录。", 14, False, MUTED)
    picture_contain(slide, ASSETS / "trial-locked.png", 2.3, 1.15, 8.7, 5.8)
    footer(slide, 5, total)

    slide = blank(prs)
    paint(slide, WHITE)
    add_text(slide, 0.6, 0.38, 12, 0.5, "它能答什么，以及不做什么", 28, True, INK)
    cols = [
        ("能答", "WhatsApp 模板、绿标与企业认证、Business 应用操作。\n广告三层结构、开户、付款、权限、像素。\n广告侧企业验证，并和绿标分开说明。"),
        ("只指路径", "封号、广告户被限：讲官方入口和申诉位置。\n不猜「为什么是你这个号」。"),
        ("转人工", "方案选型、退款赔偿、效果承诺。\n网页体验对不上的问题，引导去飞书现查。"),
    ]
    for i, (title, body) in enumerate(cols):
        x = 0.5 + i * 4.2
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.35), Inches(4.0), Inches(5.2))
        shape.fill.solid()
        shape.fill.fore_color.rgb = PALE
        shape.line.color.rgb = LINE
        add_text(slide, x + 0.25, 1.6, 3.5, 0.5, title, 22, True, BLUE)
        add_text(slide, x + 0.25, 2.3, 3.5, 3.8, body, 16, False, INK)
    footer(slide, 6, total)

    videos = [
        (
            "待放入视频  1",
            "飞书对话：模板有哪些类型",
            "请录一段飞书里问「模板都有哪些类型」，从发出到带官方链接的回复。",
        ),
        (
            "待放入视频  2",
            "飞书对话：绿标和企业认证",
            "请录「绿标 / 企业认证」或广告配置（开户、像素）。用来说明飞书会现查文档。",
        ),
        (
            "待放入视频  3",
            "飞书对话：转人工",
            "请录封号个案或退款。用来说明边界：能讲步骤，不承诺解开，也不答应退款。",
        ),
    ]
    for n, (kicker, title, body) in enumerate(videos, start=7):
        slide = blank(prs)
        paint(slide, WHITE)
        add_text(slide, 0.7, 0.45, 12, 0.35, kicker, 14, True, BLUE)
        add_text(slide, 0.7, 0.85, 12, 0.55, title, 28, True, INK)
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(1.7), Inches(11.9), Inches(4.3))
        shape.fill.solid()
        shape.fill.fore_color.rgb = RGBColor(0xEE, 0xF2, 0xFB)
        shape.line.color.rgb = BLUE
        add_text(slide, 1.1, 3.15, 11.1, 1.3, "视频位置\n录好后发来，替换这一页里的占位。", 22, True, NAVY, PP_ALIGN.CENTER)
        add_text(slide, 0.7, 6.2, 12, 0.7, body, 16, False, MUTED)
        notes = slide.notes_slide.notes_text_frame
        notes.text = title + "\n" + body
        footer(slide, n, total)

    prs.save(OUT)
    print(f"wrote {OUT}")


if __name__ == "__main__":
    build()
