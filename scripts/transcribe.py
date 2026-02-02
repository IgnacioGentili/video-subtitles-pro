import whisper
import json
import sys

def group_into_phrases(words, max_words=3, max_duration=1.5):
    """Agrupa palabras en frases, manteniendo timing individual"""
    phrases = []
    current_phrase = []
    phrase_start = None
    
    for word in words:
        if not current_phrase:
            current_phrase = [word]
            phrase_start = word["start"]
        elif (len(current_phrase) < max_words and 
              word["end"] - phrase_start < max_duration and
              word["start"] - current_phrase[-1]["end"] < 0.3):
            current_phrase.append(word)
        else:
            phrases.append({
                "words": current_phrase,
                "start": phrase_start,
                "end": current_phrase[-1]["end"]
            })
            current_phrase = [word]
            phrase_start = word["start"]
    
    if current_phrase:
        phrases.append({
            "words": current_phrase,
            "start": phrase_start,
            "end": current_phrase[-1]["end"]
        })
    
    return phrases

def transcribe_video(video_path, output_path="public/words.json"):
    print("🎤 Transcribiendo video...")
    model = whisper.load_model("base")
    result = model.transcribe(video_path, word_timestamps=True)
    
    words = []
    for segment in result["segments"]:
        for word_info in segment.get("words", []):
            word = word_info["word"].strip()
            if word:
                words.append({
                    "word": word,
                    "start": round(word_info["start"], 2),
                    "end": round(word_info["end"], 2)
                })
    
    phrases = group_into_phrases(words, max_words=3, max_duration=1.5)
    
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(phrases, f, ensure_ascii=False, indent=2)
    
    print(f"✅ {len(phrases)} frases guardadas en {output_path}")
    return phrases

if __name__ == "__main__":
    video = sys.argv[1] if len(sys.argv) > 1 else "public/video.mp4"
    transcribe_video(video)
