import pandas as pd
df=pd.read_csv(r"C:\Users\user\OneDrive\Desktop\EL\youtube_videos_5000.csv")
print(df.head());

df.info();
df = df.drop_duplicates()
df['description'] = df['description'].fillna('No description')
df['title'] = df['title'].fillna('Untitled')
df = df.applymap(lambda x: x.strip() if isinstance(x, str) else x)
df['publish_date'] = pd.to_datetime(df['publish_date'], errors='coerce')
import re

def clean_text(text):
    text = re.sub(r'[^\x00-\x7F]+', '', text)  # remove non-ASCII chars
    return text

df['title'] = df['title'].apply(clean_text)
df['description'] = df['description'].apply(clean_text)
df['channel_title'] = df['channel_title'].apply(clean_text)


df.to_csv('cleaned_youtube_videos.csv', index=False)
print("Cleaned CSV saved successfully!")

print(df.isnull().sum())
print(df.duplicated().sum())

  