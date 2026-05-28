from django.db import models
from companies.models import Company
from authentication.models import User

class DataSource(models.Model):

    SOURCE_TYPES = (
        ('sap', 'SAP'),
        ('utility', 'Utility'),
        ('travel', 'Travel'),
    )

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE
    )

    source_type = models.CharField(
        max_length=20,
        choices=SOURCE_TYPES
    )

    file_name = models.CharField(max_length=255)

    uploaded_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True
    )

    uploaded_at = models.DateTimeField(auto_now_add=True)