output "vpc_id" {
  description = "The ID of the provisioned VPC"
  value       = aws_vpc.skillforge_vpc.id
}

output "ecs_cluster_name" {
  description = "The name of the ECS Microservices Cluster"
  value       = aws_ecs_cluster.skillforge_ecs.name
}

output "gateway_security_group_id" {
  description = "Security Group ID protecting API Gateway"
  value       = aws_security_group.gateway_sg.id
}
