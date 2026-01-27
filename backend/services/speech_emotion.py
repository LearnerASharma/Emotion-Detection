import librosa
import numpy as np
import soundfile as sf
import io

class SpeechEmotionAnalyzer:
    def __init__(self):
        """Initialize the speech emotion analyzer"""
        try:
            self.emotions = ['neutral', 'calm', 'happy', 'sad', 'angry', 'fearful', 'disgust', 'surprised']
            print("✅ Speech emotion analyzer initialized successfully")
        except Exception as e:
            print(f"⚠️ Error initializing speech analyzer: {e}")
    
    def analyze(self, audio_file):
        """
        Analyze emotion in speech/audio
        
        Args:
            audio_file: Audio file from request
            
        Returns:
            dict: Emotion analysis results
        """
        try:
            # Read audio file
            audio_bytes = audio_file.read()
            audio_data, sample_rate = sf.read(io.BytesIO(audio_bytes))
            
            # Extract audio features
            features = self._extract_features(audio_data, sample_rate)
            
            # Predict emotion (simplified)
            emotion_scores = self._predict_emotion(features)
            
            # Get dominant emotion
            dominant_emotion = max(emotion_scores.items(), key=lambda x: x[1])
            
            return {
                "dominant_emotion": dominant_emotion[0],
                "confidence": dominant_emotion[1],
                "all_emotions": emotion_scores,
                "audio_duration": len(audio_data) / sample_rate,
                "sample_rate": sample_rate,
                "features": {
                    "pitch_mean": float(features['pitch_mean']),
                    "energy_mean": float(features['energy_mean']),
                    "tempo": float(features['tempo'])
                }
            }
            
        except Exception as e:
            return {
                "error": str(e),
                "emotions": {}
            }
    
    def _extract_features(self, audio, sample_rate):
        """
        Extract audio features for emotion detection
        
        Args:
            audio: Audio signal
            sample_rate: Sample rate
            
        Returns:
            dict: Extracted features
        """
        features = {}
        
        try:
            # Extract MFCC features
            mfcc = librosa.feature.mfcc(y=audio, sr=sample_rate, n_mfcc=13)
            features['mfcc_mean'] = np.mean(mfcc, axis=1)
            features['mfcc_std'] = np.std(mfcc, axis=1)
            
            # Extract pitch (fundamental frequency)
            pitches, magnitudes = librosa.piptrack(y=audio, sr=sample_rate)
            pitch_values = []
            for t in range(pitches.shape[1]):
                index = magnitudes[:, t].argmax()
                pitch = pitches[index, t]
                if pitch > 0:
                    pitch_values.append(pitch)
            
            features['pitch_mean'] = np.mean(pitch_values) if pitch_values else 0
            features['pitch_std'] = np.std(pitch_values) if pitch_values else 0
            
            # Extract energy
            energy = librosa.feature.rms(y=audio)[0]
            features['energy_mean'] = np.mean(energy)
            features['energy_std'] = np.std(energy)
            
            # Extract tempo
            tempo, _ = librosa.beat.beat_track(y=audio, sr=sample_rate)
            features['tempo'] = tempo
            
            # Extract zero crossing rate
            zcr = librosa.feature.zero_crossing_rate(audio)[0]
            features['zcr_mean'] = np.mean(zcr)
            features['zcr_std'] = np.std(zcr)
            
            # Extract spectral features
            spectral_centroids = librosa.feature.spectral_centroid(y=audio, sr=sample_rate)[0]
            features['spectral_centroid_mean'] = np.mean(spectral_centroids)
            
        except Exception as e:
            print(f"Feature extraction error: {e}")
        
        return features
    
    def _predict_emotion(self, features):
        """
        Predict emotion from audio features
        This is a simplified heuristic - in production use a trained model
        
        Args:
            features: Extracted audio features
            
        Returns:
            dict: Emotion scores
        """
        # Initialize base scores
        scores = {emotion: 10.0 for emotion in self.emotions}
        
        # Simple heuristics based on features (demo only)
        pitch_mean = features.get('pitch_mean', 0)
        energy_mean = features.get('energy_mean', 0)
        tempo = features.get('tempo', 0)
        
        # High pitch + high energy = happy/surprised
        if pitch_mean > 200 and energy_mean > 0.1:
            scores['happy'] += 30
            scores['surprised'] += 25
        
        # Low pitch + low energy = sad/calm
        elif pitch_mean < 150 and energy_mean < 0.05:
            scores['sad'] += 30
            scores['calm'] += 20
        
        # High energy + fast tempo = angry/fearful
        elif energy_mean > 0.15 and tempo > 130:
            scores['angry'] += 30
            scores['fearful'] += 20
        
        # Moderate values = neutral
        else:
            scores['neutral'] += 25
            scores['calm'] += 15
        
        # Normalize to 100%
        total = sum(scores.values())
        normalized_scores = {
            k: round((v / total) * 100, 2)
            for k, v in scores.items()
        }
        
        return normalized_scores