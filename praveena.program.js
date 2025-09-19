from pydub import AudioSegment
from pydub.generators import Sine

# Define tempo and time signature
tempo = 120  # beats per minute
beats_per_measure = 4
duration_per_beat = 60000 / tempo  # in milliseconds

# Create a simple rhythm pattern
kick = Sine(60).to_audio_segment(duration=duration_per_beat)  # Kick drum sound
snare = Sine(100).to_audio_segment(duration=duration_per_beat)  # Snare drum sound
hi_hat = Sine(500).to_audio_segment(duration=duration_per_beat)  # Hi-hat sound

# Create a measure (4 beats)
rhythm_pattern = [kick, hi_hat, sna_]()_
from midiutil import MIDIFile

# Create a MIDI file
midi = MIDIFile(1)  # One track
track = 0
midi.addTrackName(track, 0, "Rhythmic Pattern")
midi.addTempo(track, 0, 120)  # Tempo 120 BPM

# Add some notes (C, E, G, and a snare hit)
time = 0  # Start at time 0
midi.addNote(track, 0, 60, time, 1, 100)  # C note, 1 beat duration
midi.addNote(track, 0, 64, time + 1, 1, 100)  # E note, 1 beat later
midi.addNote(track, 0, 67, time + 2, 1, 100)  # G note, 1 beat later
midi.addNote(track, 0, 50, time + 3, 1, 100)  # Snare drum hit

# Save the file
with open("rhythmic_tune.mid", "wb") as f:
    midi.writeFile(f)
