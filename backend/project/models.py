from django.db import models

class Project(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    subtitle = models.CharField(max_length=300, blank=True)
    description = models.TextField()
    tools = models.CharField(max_length=300)
    created_at = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return self.title


class ProjectSection(models.Model):
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name = "section"
    )
    title = models.CharField(max_length=200)
    section_type = models.CharField(
        max_length=50,
        choices=[
            ("text", "Text"),
            ("code", "Code"),
            ("sql", "SQL"),
            ("image", "Image"),
            ("insight", "Insight"),
        ]
    )
    content = models.TextField()
    order = models.PositiveBigIntegerField(default=0)

    class Meta:
        ordering = ["order"]
    
    def _str_(self):
        return f"(self.project.title) - (self.title)"
    