#!/bin/bash
# Usage: master_qc.sh raw.mp4 final.mp4   — two-pass loudnorm to -14 LUFS / -1 dBTP, then QC report
set -e; IN=$1; OUT=$2
J=$(ffmpeg -hide_banner -i "$IN" -af loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -I -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$IN" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=7:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "$OUT"
echo "== specs"; ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,sample_rate,channels,bit_rate -of compact "$OUT"
echo "== loudness"; ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I|LRA|Peak):'
echo "== black frames (>=0.1s)"; ffmpeg -hide_banner -i "$OUT" -vf blackdetect=d=0.1:pix_th=0.05 -an -f null - 2>&1 | grep -o 'black_start.*' || echo none
echo "== audio gaps (>0.8s below -45dB)"; ffmpeg -hide_banner -i "$OUT" -af silencedetect=n=-45dB:d=0.8 -f null - 2>&1 | grep -oE 'silence_(start|end|duration): [0-9.]+' | paste - - - || echo none
echo "== frozen video (>2s)"; ffmpeg -hide_banner -i "$OUT" -vf freezedetect=n=0.001:d=2 -an -f null - 2>&1 | grep -oE 'freeze_(start|duration): [0-9.]+' | paste - - || echo none
