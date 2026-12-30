# video-editing-reference-analysis

Reference-video analysis and a Remotion production of a Nepali explainer (Claude video, part 1).

- `reference_analysis.md`: analysis of the two reference videos plus the editing blueprint
- `production_plan.md`: asset inspection and scene plan
- `script/`: the Nepali script, timing builder (`build_timing.py` → `video/src/timing.json`) and image cutout tool
- `assets/`: voiceover, vidIQ sound effects, source images (`logos/` and `music/` still empty)
- `video/`: Remotion project (1080×1920, 30 fps)
- `deliverables/`: rendered drafts (v1, v2)

## Render

```bash
cd video && npm ci
npx remotion render Main out/render_raw.mp4
bash master_qc.sh out/render_raw.mp4 out/final.mp4
```
