terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# 1. Virtual Private Cloud (VPC)
resource "aws_vpc" "skillforge_vpc" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name        = "skillforge-vpc"
    Environment = var.environment
    SDG_Project = "UN-SDG-4-Education"
  }
}

# 2. Public Subnets
resource "aws_subnet" "public_1" {
  vpc_id                  = aws_vpc.skillforge_vpc.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "${var.aws_region}a"
  map_public_ip_on_launch = true

  tags = {
    Name = "skillforge-public-1"
  }
}

resource "aws_subnet" "public_2" {
  vpc_id                  = aws_vpc.skillforge_vpc.id
  cidr_block              = "10.0.2.0/24"
  availability_zone       = "${var.aws_region}b"
  map_public_ip_on_launch = true

  tags = {
    Name = "skillforge-public-2"
  }
}

# 3. Internet Gateway
resource "aws_internet_gateway" "skillforge_igw" {
  vpc_id = aws_vpc.skillforge_vpc.id

  tags = {
    Name = "skillforge-igw"
  }
}

# 4. ECS Cluster / EKS for Microservices Deployment
resource "aws_ecs_cluster" "skillforge_ecs" {
  name = "skillforge-microservices-cluster"

  setting {
    name  = "containerInsights"
    value = "enabled"
  }

  tags = {
    Environment = var.environment
    SDG_Goal    = "SDG-4-Quality-Education"
  }
}

# 5. Security Group for Microservices & Gateway
resource "aws_security_group" "gateway_sg" {
  name        = "skillforge-gateway-sg"
  description = "Allow HTTP and HTTPS inbound traffic"
  vpc_id      = aws_vpc.skillforge_vpc.id

  ingress {
    description = "HTTP"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "API Gateway"
    from_port   = 5000
    to_port     = 5000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "skillforge-gateway-sg"
  }
}
