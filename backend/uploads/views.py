import pandas as pd
from rest_framework import status

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser

from emissions.models import EmissionRecord

class SAPUploadView(APIView):

    parser_classes = [MultiPartParser]

    def get(self, request):

        return Response({
            'message': 'Use POST request with CSV file upload'
        })

    def post(self, request):

        uploaded_file = request.FILES.get('file')

        if not uploaded_file:
            return Response(
                {
                    'error': 'No file uploaded'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            df = pd.read_csv(uploaded_file)

            for _, row in df.iterrows():

                quantity = row['Quantity']
                unit = row['Unit']

                normalized_value = quantity
                normalized_unit = unit

                if unit == 'gallons':
                    normalized_value = quantity * 3.78541
                    normalized_unit = 'liters'

                suspicious = False

                if quantity <= 0:
                    suspicious = True

                EmissionRecord.objects.create(
                    scope='Scope 1',
                    category='Fuel',
                    activity_type=row['Material'],
                    raw_value=quantity,
                    normalized_value=normalized_value,
                    normalized_unit=normalized_unit,
                    suspicious=suspicious,
                    status='pending'
                )

            return Response({
                'message': 'SAP Upload Successful'
            })

        except Exception as e:

            return Response(
                {
                    'error': str(e)
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class UtilityUploadView(APIView):

    parser_classes = [MultiPartParser]

    def post(self, request):

        file = request.FILES['file']

        df = pd.read_csv(file)

        for _, row in df.iterrows():

            suspicious = False

            if row['Consumption kWh'] > 100000:
                suspicious = True

            EmissionRecord.objects.create(
                scope='Scope 2',
                category='Electricity',
                activity_type='Electricity Consumption',
                raw_value=row['Consumption kWh'],
                normalized_value=row['Consumption kWh'],
                normalized_unit='kWh',
                suspicious=suspicious,
                status='pending'
            )

        return Response({
            'message': 'Utility Upload Successful'
        })


class TravelUploadView(APIView):

    parser_classes = [MultiPartParser]

    def post(self, request):

        file = request.FILES['file']

        df = pd.read_csv(file)

        for _, row in df.iterrows():

            suspicious = False

            if pd.isna(row['Distance']):
                suspicious = True

            EmissionRecord.objects.create(
                scope='Scope 3',
                category='Business Travel',
                activity_type='Flight',
                raw_value=row['Distance'],
                normalized_value=row['Distance'],
                normalized_unit='km',
                suspicious=suspicious,
                status='pending'
            )

        return Response({
            'message': 'Travel Upload Successful'
        })