from transformers import pipeline
import torch

class TextEmotionAnalyzer:
    def __init__(self):
        """Initialize the text emotion analyzer with pre-trained model"""
        try:
            # Use a pre-trained emotion classification model
            self.classifier = pipeline(
                "text-classification",
                model="j-hartmann/emotion-english-distilroberta-base",
                return_all_scores=True,
                device=0 if torch.cuda.is_available() else -1
            )
            print("✅ Text emotion analyzer initialized successfully")
        except Exception as e:
            print(f"⚠️ Error initializing text analyzer: {e}")
            self.classifier = None
    
    def analyze(self, text):
        """
        Analyze emotion in text
        
        Args:
            text (str): Input text to analyze
            
        Returns:
            dict: Emotion analysis results
        """
        if not self.classifier:
            return {
                "error": "Model not initialized",
                "emotions": {}
            }
        
        try:
            # Get predictions
            results = self.classifier(text)[0]
            
            # Format results
            emotions = {}
            dominant_emotion = None
            max_score = 0
            
            for result in results:
                emotion = result['label']
                score = round(result['score'] * 100, 2)
                emotions[emotion] = score
                
                if score > max_score:
                    max_score = score
                    dominant_emotion = emotion
            
            return {
                "dominant_emotion": dominant_emotion,
                "confidence": max_score,
                "all_emotions": emotions,
                "text_length": len(text),
                "word_count": len(text.split())
            }
            
        except Exception as e:
            return {
                "error": str(e),
                "emotions": {}
            }
    
    def batch_analyze(self, texts):
        """
        Analyze multiple texts
        
        Args:
            texts (list): List of texts to analyze
            
        Returns:
            list: List of analysis results
        """
        results = []
        for text in texts:
            results.append(self.analyze(text))
        return results