from audit.models import AuditLog
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import EmissionRecord
from .serializers import EmissionRecordSerializer


@api_view(['GET'])
def get_records(request):

    records = EmissionRecord.objects.all()

    serializer = EmissionRecordSerializer(
        records,
        many=True
    )

    return Response(serializer.data)


@api_view(['POST'])
def approve_record(request, pk):

    record = EmissionRecord.objects.get(id=pk)

    old_status = record.status

    record.status = 'approved'

    record.save()

    AuditLog.objects.create(
        record=record,
        action='Approved',
        old_value={
            'status': old_status
        },
        new_value={
            'status': 'approved'
        }
    )

    return Response({
        'message': 'Approved'
    })

@api_view(['POST'])
def reject_record(request, pk):

    record = EmissionRecord.objects.get(id=pk)

    old_status = record.status

    record.status = 'rejected'

    record.save()

    AuditLog.objects.create(
        record=record,
        action='Rejected',
        old_value={
            'status': old_status
        },
        new_value={
            'status': 'rejected'
        }
    )

    return Response({
        'message': 'Rejected'
    })