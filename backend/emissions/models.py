from django.db import models
from companies.models import Company
from uploads.models import DataSource

class EmissionRecord(models.Model):

    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    )

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        null=True
    )

    source = models.ForeignKey(
        DataSource,
        on_delete=models.CASCADE,
        null=True
    )

    scope = models.CharField(max_length=50)

    category = models.CharField(max_length=100)

    activity_type = models.CharField(max_length=255)

    raw_value = models.FloatField()

    normalized_value = models.FloatField()

    normalized_unit = models.CharField(max_length=50)

    suspicious = models.BooleanField(default=False)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES
    )

    created_at = models.DateTimeField(auto_now_add=True)