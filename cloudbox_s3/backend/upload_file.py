import boto3
import os
from botocore.exceptions import NoCredentialsError, ClientError

# Configuration from environment variables
BUCKET_NAME = os.getenv("S3_BUCKET")
REGION_NAME = os.getenv("AWS_REGION")

def upload_to_s3(file_name, object_name=None):
    if object_name is None:
        object_name = os.path.basename(file_name)

    try:
        s3_client = boto3.client(
            "s3",
            region_name=REGION_NAME
        )

        s3_client.upload_file(file_name, BUCKET_NAME, object_name)
        print(f"✅ File '{file_name}' uploaded to '{BUCKET_NAME}/{object_name}'")

    except FileNotFoundError:
        print("❌ File not found")
    except NoCredentialsError:
        print("❌ AWS credentials not found")
    except ClientError as e:
        print(f"❌ AWS error: {e}")
    except Exception as e:
        print(f"❌ Unexpected error: {e}")

if __name__ == "__main__":
    file_path = r"C:\Users\KIIT0001\Desktop\testg.txt.txt"
    upload_to_s3(file_path)
