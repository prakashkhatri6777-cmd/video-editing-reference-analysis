# Maps script phrases onto detected speech segments (silencedetect -35dB/0.12s),
# then spreads word times inside each phrase by character length.
import json, re, sys
SEG = [  # (start, end, text)
(0.00,1.06,"के तपाईँलाई थाहा छ?"),
(1.67,1.85,"अब"),
(1.98,4.68,"Claude AI लाई एउटा Professional Video Editor"),
(4.99,7.40,"र Graphic Designer जस्तै काम लगाउन सकिन्छ।"),
(8.04,11.14,"त्यो पनि आफूले चाहेको डिजाइन, एनिमेसन,"),
(11.30,13.22,"टेक्स्ट इफेक्ट र ट्रान्जिसनसहित!"),
(13.92,17.49,"यदि तपाईँ पनि Claude AI बाट यस्तै भिडियो बनाउन चाहनुहुन्छ भने"),
(17.89,20.19,"आजको यो भिडियो अन्तिमसम्म हेर्नुहोस्।"),
(20.89,23.12,"यसका लागि सबैभन्दा पहिले"),
(23.26,24.95,"तपाईँसँग Claude AI को अकाउन्ट हुनुपर्छ।"),
(25.63,28.46,"त्यसपछि हामीलाई चाहिन्छ केही आवश्यक Skills र Tools"),
(28.59,29.09,"हरू।"),
(29.86,31.12,"पहिलो हो Remotion।"),
(31.75,34.05,"यसले हाम्रो भिडियोमा Motion Graphics,"),
(34.18,35.14,"Text Animation,"),
(35.49,39.67,"Charts, Shapes र विभिन्न Visual Effects तयार गर्न मद्दत गर्छ।"),
(40.37,42.06,"दोस्रो हो FFmpeg।"),
(42.61,43.96,"यसले भिडियो Render,"),
(44.17,44.59,"Cut,"),
(44.74,45.40,"Merge"),
(45.52,47.88,"र MP4 Export गर्न सहयोग गर्छ।"),
(48.57,50.48,"तेस्रो हो Node.js,"),
(50.86,54.47,"जसले Remotion र अन्य आवश्यक कोडहरू चलाउन मद्दत गर्छ।"),
(55.19,56.39,"त्यसपछि हामीलाई चाहिन्छ"),
(56.52,58.28,"Professional Video Editing Skill,"),
(58.70,59.89,"Graphic Design Skill,"),
(60.23,61.43,"Motion Graphics Skill,"),
(61.78,62.79,"Typography Skill"),
(63.05,64.11,"र Animation Skill।"),
(64.76,65.98,"यी Skills को मद्दतले"),
(66.12,66.59,"Claude लाई"),
(66.75,68.31,"कुन डिजाइन कसरी बनाउने,"),
(68.70,70.10,"कुन टेक्स्ट कहाँ राख्ने,"),
(70.47,71.73,"कस्तो एनिमेसन दिने"),
(72.04,75.14,"र भिडियो कसरी तयार गर्ने भन्ने निर्देशन दिन सकिन्छ।"),
(75.74,78.09,"अनि आफ्नो आवश्यकता अनुसार"),
(78.21,79.58,"Fonts, Icons,"),
(79.85,81.43,"Images, Backgrounds,"),
(81.56,83.31,"Logos र Music पनि प्रयोग गर्न सकिन्छ।"),
(83.85,85.18,"सबैभन्दा राम्रो कुरा,"),
(85.53,88.37,"यी सबै कुरा सही तरिकाले सेटअप गरिसकेपछि"),
(88.75,91.84,"तपाईँले Claude लाई सामान्य भाषामै निर्देशन दिएर"),
(91.99,93.60,"Graphic Design भिडियो बनाउन"),
(93.90,96.17,"र पटक-पटक परिवर्तन गर्न सक्नुहुन्छ।"),
(96.79,98.42,"तर एउटा कुरा याद गर्नुहोस्,"),
(98.89,103.30,"Claude को Free Plan मा यी सबै सुविधा स्वतः उपलब्ध हुन्छन् भन्ने होइन।"),
(103.90,109.25,"Claude Code, Remotion र आवश्यक Tools को छुट्टाछुट्टै सेटअप गर्नुपर्ने हुन सक्छ।"),
(109.93,113.67,"अब अर्को भागमा म तपाईँहरूलाई यी सबै Skills"),
(114.02,115.23,"कसरी बनाउने,"),
(115.79,118.57,"कसरी Install गर्ने र Claude बाट एउटा"),
(118.71,120.03,"Professional Graphic Design भिडियो"),
(120.20,121.59,"कसरी तयार गर्ने भनेर Practical रूपमा देखाउनेछु।"),
(122.13,124.15,"त्यसैले अर्को भाग हेर्न नबिर्सनुहोला।"),
(124.61,125.02,"साथै,"),
(125.36,126.74,"अर्को भाग चाहनुहुन्छ भने"),
(126.87,128.74,"कमेन्टमा NEXT PART लेख्नुहोस्।"),
(129.22,131.54,"तपाईँहरूका लागि म अर्को भाग लिएर आउनेछु,"),
(131.90,134.14,"जहाँ यी सबै Skills कसरी बनाउने,"),
(134.46,135.46,"Install गर्ने"),
(135.87,138.33,"र Claude बाट Professional Graphic Design भिडियो"),
(138.47,139.78,"कसरी तयार गर्ने भनेर"),
(139.96,141.35,"Practical रूपमा देखाउनेछु।"),
]
# sanity: concatenated phrases must equal the script word-for-word
script = open(sys.argv[1]).read().split()
joined = " ".join(t for _,_,t in SEG).split()
assert script == joined, [ (i,a,b) for i,(a,b) in enumerate(zip(script,joined)) if a!=b ][:3] or (len(script),len(joined))
words=[]
for s,e,t in SEG:
    ws=t.split(); w8=[max(len(re.sub(r'[^\w]','',w)),2)+1 for w in ws]; tot=sum(w8); c=s
    for w,k in zip(ws,w8):
        d=(e-s)*k/tot; words.append({"w":w,"s":round(c,3),"e":round(c+d,3)}); c+=d
json.dump({"segments":[{"s":s,"e":e,"t":t} for s,e,t in SEG],"words":words},open(sys.argv[2],"w"),ensure_ascii=False,indent=0)
print("words",len(words),"segments",len(SEG),"OK: script matches")
