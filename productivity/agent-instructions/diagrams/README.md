# Blog diagrams

PlantUML source files live beside their rendered SVGs. To regenerate all images from this directory with PlantUML CLI and the Minty theme:

```sh
plantuml -tsvg -theme minty *.puml
```

The checked-in SVGs are used by the blog post. Edit the `.puml` source, then run the command above to refresh the rendered artifact.

The overall hand-drawn overview is authored in `agent-guide-overview.d2`. Render it with the D2 CLI sketch mode and ELK layout:

```sh
d2 --sketch --layout=elk agent-guide-overview.d2 agent-guide-overview.svg
```
