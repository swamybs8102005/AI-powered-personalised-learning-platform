import csv
from googleapiclient.discovery import build

# =====================
# 1️⃣ Set your API key
# =====================
API_KEY = "AIzaSyDLJBQLH3ZM6ZKwoyQRRKT3gH2pbLdzVYI"  # <-- Replace with your actual YouTube API key
YOUTUBE_API_SERVICE_NAME = "youtube"
YOUTUBE_API_VERSION = "v3"

# Initialize YouTube API client
youtube = build(YOUTUBE_API_SERVICE_NAME, YOUTUBE_API_VERSION, developerKey=API_KEY)

# =====================
# 2️⃣ Topics to search (100 topics)
# =====================
topics = [
    # Advanced Programming & Tools
    "C# programming tutorial", "Perl programming tutorial", "Scala full course",
    "MATLAB programming", "Julia programming tutorial", "COBOL basics",
    "Assembly language tutorial", "Fortran programming basics", "R programming tutorial",
    "Shell scripting for beginners", "PowerShell scripting tutorial",
    "Git and GitHub full course", "Version control tutorial", "Agile software development",
    "Scrum methodology tutorial", "Kanban board tutorial", "Software testing tutorial",
    "Manual testing tutorial", "Automation testing with Selenium", "JUnit testing tutorial",
    "API testing with Postman", "REST API tutorial", "GraphQL tutorial",
    "Microservices architecture tutorial", "System design interview preparation",
    "Low level design tutorial", "High level design tutorial", "UML diagrams tutorial",
    "Software architecture patterns", "Design thinking for engineers",

    # Data Engineering & Analytics
    "Data engineering tutorial", "ETL process tutorial", "Airflow data pipelines",
    "Data lake architecture", "Data warehouse concepts", "Snowflake tutorial",
    "Power BI tutorial", "Tableau data visualization", "Excel for data analysis",
    "Google Sheets automation", "Business Intelligence fundamentals",
    "Predictive analytics tutorial", "Data storytelling tutorial",
    "Time series forecasting", "Recommendation systems tutorial",

    # AI, ML & Advanced Computing
    "Reinforcement learning tutorial", "Transfer learning tutorial",
    "Natural language processing with Python", "Speech recognition project",
    "Chatbot development tutorial", "OpenCV computer vision tutorial",
    "AI projects for beginners", "AI ethics and bias", "Explainable AI tutorial",
    "Quantum computing for beginners", "Quantum algorithms introduction",
    "Neuromorphic computing overview", "Bioinformatics tutorial",
    "Genetic algorithms tutorial", "Swarm intelligence tutorial",
    "Optimization algorithms tutorial",

    # DevOps & Cloud Advanced
    "Serverless architecture tutorial", "AWS Lambda tutorial",
    "Google Cloud Functions tutorial", "Azure DevOps pipelines",
    "Kubernetes advanced concepts", "Helm charts tutorial", "Docker Compose tutorial",
    "Continuous Integration with GitHub Actions", "Monitoring with Prometheus and Grafana",
    "Infrastructure as Code tutorial", "Cloud security best practices",
    "Multi-cloud deployment tutorial", "Cloud cost optimization tips",

    # Cybersecurity Advanced
    "Bug bounty tutorial", "Kali Linux tutorial", "Wireshark tutorial",
    "Network packet analysis", "SQL injection tutorial", "XSS attack tutorial",
    "Web application security basics", "Security operations center training",
    "Digital forensics tutorial", "Incident response tutorial",
    "Malware analysis tutorial", "Cyber laws in India", "Blockchain security tutorial",

    # Engineering & Core Subjects (Advanced)
    "Thermodynamics tutorial", "Fluid mechanics tutorial", "Strength of materials tutorial",
    "Machine design tutorial", "Heat transfer tutorial", "Control engineering tutorial",
    "Signal processing with MATLAB", "Instrumentation tutorial",
    "Electrical machines tutorial", "Power systems tutorial", "Structural engineering basics",
    "Construction materials tutorial", "Surveying tutorial", "Transportation engineering tutorial",

    # Indian Education & Career Skills
    "CAT exam preparation", "MAT exam preparation", "GMAT preparation India",
    "GRE preparation India", "IELTS preparation India", "TOEFL preparation India",
    "CUET exam preparation", "CLAT exam preparation", "CA foundation tutorial",
    "CS executive tutorial", "CFA level 1 tutorial", "Chartered accountant basics",
    "Indian economy UPSC", "Current affairs UPSC", "Geography optional UPSC",
    "Public administration UPSC", "Ethics integrity aptitude UPSC",

    # Productivity, Research & Professional Skills
    "Technical writing tutorial", "Academic research methods",
    "Thesis writing tutorial", "Reference management using Zotero",
    "LaTeX for academic papers", "Presentation skills tutorial",
    "Microsoft Word advanced", "Excel automation VBA", "Google Workspace tutorial",
    "Communication skills for engineers", "Critical thinking skills",
    "Time management for students", "Career planning for engineers",
    "Resume building tutorial", "LinkedIn optimization for jobs"
]

# =====================
# 3️⃣ Function to fetch videos for a topic
# =====================
def fetch_videos_for_topic(topic, max_results_per_topic=50):
    videos = []
    next_page_token = None

    while True:
        request = youtube.search().list(
            q=topic,
            part="snippet",
            type="video",
            maxResults=50,  # max allowed per request
            pageToken=next_page_token
        )
        response = request.execute()

        for item in response.get("items", []):
            video_id = item["id"]["videoId"]
            snippet = item["snippet"]
            videos.append([
                f"https://www.youtube.com/watch?v={video_id}",
                snippet["title"],
                snippet.get("description", ""),
                snippet["publishedAt"],
                snippet["channelTitle"]
            ])
            if len(videos) >= max_results_per_topic:
                return videos

        next_page_token = response.get("nextPageToken")
        if not next_page_token:
            break

    return videos

# =====================
# 4️⃣ Fetch videos until 5000 videos reached
# =====================
all_videos = []
max_total_videos = 5000

for topic in topics:
    if len(all_videos) >= max_total_videos:
        break
    print(f"Fetching videos for topic: {topic}")
    topic_videos = fetch_videos_for_topic(topic, max_results_per_topic=50)
    all_videos.extend(topic_videos)
    print(f"Collected {len(topic_videos)} videos for {topic}, Total so far: {len(all_videos)}")

# Trim if slightly more than 5000
all_videos = all_videos[:max_total_videos]

# =====================
# 5️⃣ Save to CSV
# =====================
csv_file = "youtube_videos.csv"
with open(csv_file, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["video_url", "title", "description", "publish_date", "channel_title"])
    for video in all_videos:
        writer.writerow(video)

print(f"inisheFd writing CSV. Total videos saved: {len(all_videos)}")
