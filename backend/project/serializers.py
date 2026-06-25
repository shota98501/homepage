from rest_framework import serializers
from .models import Project, ProjectSection

class ProjectSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectSection
        fields = ["id", "title", "section_type", "content", "order"]

class ProjectSerializer(serializers.ModelSerializer):
    section = ProjectSectionSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "subtitle",
            "description",
            "tools",
            "section",
        ]