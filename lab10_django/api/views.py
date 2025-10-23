from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse

# Lista global de productos (mock base de datos)
productos = [
    {"codigo": 1, "descripcion": "Coca cola", "precio": 2.33},
    {"codigo": 2, "descripcion": "Fanta", "precio": 1.70},
]

@csrf_exempt  # Permite POST sin CSRF token para pruebas locales
def lista_productos(request):
    if request.method == "GET":
        return JsonResponse(productos, safe=False)
    elif request.method == "POST":
        try:
            data = json.loads(request.body)
            # Aseguramos que el código y precio sean correctos
            data['codigo'] = int(data['codigo'])
            data['precio'] = float(data['precio'])
            productos.append(data)
            return JsonResponse(data, status=201)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
