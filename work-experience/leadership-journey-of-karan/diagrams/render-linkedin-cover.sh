#!/bin/sh
# Generate a LinkedIn profile cover from the editable PlantUML map.
set -eu
script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
tmp_dir=$(mktemp -d "${TMPDIR:-/tmp}/karan-linkedin-cover.XXXXXX")
trap 'rm -rf "$tmp_dir"' EXIT HUP INT TERM
plantuml -tpng -o "$tmp_dir" "$script_dir/linkedin-leadership-cover.puml"
magick "$tmp_dir/linkedin-leadership-cover.png" -resize 1088x255\> "$tmp_dir/map.png"
magick -size 1584x396 'gradient:#081C2A-#123E3B' \
  -fill '#FFFFFF0A' -stroke none \
  -draw 'circle 1520,45 1620,45 circle 1440,390 1560,390' \
  -stroke '#62DDB959' -strokewidth 1 \
  -draw 'line 427,35 427,360 line 458,88 1535,88 line 458,354 1535,354' \
  -fill '#65E0BF' -stroke none -font Arial-Bold -pointsize 16 \
  -annotate +50+52 'ENGINEERING   /   PRODUCT   /   LEADERSHIP' \
  -fill '#F6FFFD' -font Arial-Bold -pointsize 37 \
  -annotate +48+106 'KARAN BHANDARI' \
  -fill '#C1E1D9' -font Arial -pointsize 20 \
  -annotate +50+143 '17+ YEARS  ·  IDEAS INTO OUTCOMES' \
  -fill '#84E7CC' -font Arial-Bold -pointsize 20 \
  -annotate +50+179 'Build for people.' \
  -fill '#A4D6CA' -font Arial-Bold -pointsize 15 \
  -annotate +459+65 'STRATEGY   →   EXECUTION   →   IMPACT' \
  "$tmp_dir/map.png" -geometry +455+100 -compose over -composite \
  -fill '#C1E1D9' -font Arial -pointsize 14 \
  -annotate +459+381 'CUSTOMER-CENTERED  ·  HANDS-ON  ·  HUMAN-FOCUSED' \
  -units PixelsPerInch -density 300 "$script_dir/linkedin-leadership-cover.png"
printf 'Created %s\n' "$script_dir/linkedin-leadership-cover.png"
