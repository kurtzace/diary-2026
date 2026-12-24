# Repeatable diagram workflow

Use this folder pattern in any project that publishes diagrams with Markdown:

```text
diagrams/
  README.md             # source formats, render commands, and checks
  overview.d2            # D2 source for a hand-drawn overview
  workflow.puml          # PlantUML source for a process or sequence diagram
  overview.png           # published raster artifact
  workflow.png
```

Keep editable diagram source beside the exported image. Treat the source as canonical, regenerate the image after every source edit, and commit both. Link to the image with a relative Markdown path and provide useful alt text. This project publishes PNGs only; do not link to temporary renders.

## Tools

Install the command-line tools used by the diagrams you have:

- [D2](https://d2lang.com/) for the hand-drawn overview.
- [PlantUML](https://plantuml.com/) for architecture and workflow diagrams.
- [ImageMagick](https://imagemagick.org/) to set PNG resolution metadata. On recent ImageMagick installs, use `magick`; older installs may provide `convert`.

Check that each command is available before rendering:

```sh
d2 --version
plantuml -version
magick -version
```

## D2 overview

Write the flow in a `.d2` file. Use the Everglade Green theme (`104`), ELK layout, and sketch rendering for a hand-drawn overview. Set a clear reading direction and give the diagram a descriptive title and description in the source. Keep labels concise and show the main concepts and relationships rather than every implementation detail.

Example configuration:

```d2
vars: {
  d2-config: {
    layout-engine: elk
    theme: 104
  }
}

direction: right
```

Render directly to PNG with D2. Native PNG rendering preserves D2 styles and avoids SVG rasterizer issues:

```sh
d2 --sketch --layout=elk --scale=1.5 overview.d2 /tmp/overview-native.png
magick /tmp/overview-native.png -units PixelsPerInch -density 300 overview.png
```

Choose a scale that leaves text readable at the intended display size. The scale above matches the wide overview in this guide; use a lower value for very large graphs or a larger one when labels need more pixels. Do not rasterize the D2 SVG with ImageMagick for the published PNG.

## PlantUML diagrams

Write one `.puml` file per concept, such as a request flow, component map, or sequence. Use descriptive titles and simple labels. The Minty theme is applied by the command, so keep theme selection consistent across all PlantUML files.

Render every PlantUML source in the directory to PNG:

```sh
plantuml -tpng -theme minty *.puml
```

PlantUML writes one PNG next to each source. Set each generated PlantUML PNG to 300 DPI metadata:

```sh
for source in *.puml; do
  image="${source%.puml}.png"
  magick "$image" -units PixelsPerInch -density 300 "$image.tmp.png" \
    && mv "$image.tmp.png" "$image"
done
```

## Add links to the post

Use paths relative to the Markdown file that contains the image. Keep alt text specific enough to explain what the diagram shows when the image cannot be seen.

```markdown
![Request flow through validation, business logic, persistence, and response mapping](diagrams/java-service-flow.png)
```

## Verify the rendered files

After rendering, check that each intended source has a matching, non-empty PNG, that the blog points to those PNG paths, and that the images look correct when opened. In particular, check for clipped text, thin or unreadable lines, unexpected whitespace, and blank or black shapes.

```sh
for source in *.puml; do
  test -s "${source%.puml}.png" || exit 1
done
test -s overview.png
identify -format '%f: %wx%h, %x x %y %U\n' *.png
```

The resolution should report 118.11 pixels per centimetre, which is 300 pixels per inch. Also open the PNGs in an image viewer; metadata and non-zero file size cannot prove that the diagram rendered visibly.

## Update checklist

1. Edit the `.d2` or `.puml` source.
2. Run the matching CLI render command above.
3. Apply 300 DPI metadata to the newly rendered PNG.
4. Open the PNG and inspect text, layout, theme, and clipping.
5. Check image links and alt text in the Markdown post.
6. Commit the source and the corresponding PNG together.
