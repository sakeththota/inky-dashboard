from flask import Flask, render_template
from PIL import Image
from inky.auto import auto

OG_IMAGE_URL = "http://localhost:3000/api/og"

def show_on_inky(url: str):
    response = requests.get(url)
    response.raise_for_status()

    img = Image.open(image_path).resize(inky_display.resolution)

    inky_display = auto()
    inky_display.set_border(inky_display.WHITE)

    inky_display.set_image(img)
    inky_display.show()

if __name__ == "__main__":
    show_on_inky(OG_IMAGE_URL)
