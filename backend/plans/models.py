from django.db import models
from django.conf import settings
from uuid import uuid4
# Create your models here.


class Plan(models.Model):
    PLAN_CHOICES = [
        ("free", "Free"),
        ("pro", "Pro"),
    ]

    unique_id = models.UUIDField(primary_key=True, default=uuid4, editable=False)
    title = models.CharField(max_length=10, choices=PLAN_CHOICES, default="free")

    price = models.PositiveIntegerField(default=0)

    status = models.CharField(
        max_length=10,
        choices=[("inactive", "Inactive"), ("active", "Active")],
        default="active",
    )

    max_messages = models.PositiveIntegerField(default=200)   # free: 200, pro: 2000

    def __str__(self):
        return f"{self.title} (${self.price})"

   

class UserPlan(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    used_messages = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.user.username} - {self.plan.title}"

