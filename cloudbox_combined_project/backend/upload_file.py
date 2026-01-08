import os
import boto3
from botocore.exceptions import NoCredentialsError

# ==== CHANGE THESE TO YOUR OWN VALUES ====
BUCKET_NAME = "my-cloudbox-uploads-123"   # Your S3 bucket name
REGION_NAME = "us-east-1"                  # Your bucket's AWS region
ACCESS_KEY = "YOUR_ACCESS_KEY_ID"          # Replace with your AWS access key
SECRET_KEY = "YOUR_SECRET_ACCESS_KEY"      # Replace with your AWS secret key
# =========================================

def upload_to_s3(file_name, object_name=None):
    """Upload a file to an S3 bucket"""
    # Only send the filename to S3, not the full path
    if object_name is None:
        object_name = os.path.basename(file_name)

    # Create an S3 client
    s3_client = boto3.client(
        's3',
        aws_access_key_id=ACCESS_KEY,
        aws_secret_access_key=SECRET_KEY,
        region_name=REGION_NAME
    )

    try:
        s3_client.upload_file(file_name, BUCKET_NAME, object_name)
        print(f"✅ File '{file_name}' uploaded to '{BUCKET_NAME}/{object_name}' successfully.")
    except FileNotFoundError:
        print("❌ The file was not found.")
    except NoCredentialsError:
        print("❌ AWS credentials not available or incorrect.")
    except Exception as e:
        print(f"❌ Upload failed: {e}")

if __name__ == "__main__":
    # Full Windows path to your file
    file_path = r"C:\Users\KIIT0001\Desktop\testg.txt"
    upload_to_s3(file_path)
