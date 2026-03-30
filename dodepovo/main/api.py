# main/views.py - добавь эти функции

from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.contrib.auth.decorators import login_required
import json

@login_required
@require_POST
def save_inventory_api(request):
    """Сохраняет инвентарь и баланс пользователя"""
    try:
        data = json.loads(request.body)
        profile = Profile.objects.get(user=request.user)
        
        # Сохраняем баланс
        profile.balance = data.get('balance', profile.balance)
        profile.save()
        
        # Сохраняем предметы инвентаря
        from .models import Item, Inventory
        inventory_items = data.get('inventory', [])
        
        # Очищаем старый инвентарь и добавляем новый
        Inventory.objects.filter(user=request.user).delete()
        for item_data in inventory_items:
            item, _ = Item.objects.get_or_create(
                name=item_data['name'],
                defaults={
                    'image': item_data['image'],
                    'rarity': item_data.get('rarity', 'trash')
                }
            )
            Inventory.objects.create(user=request.user, item=item)
        
        return JsonResponse({'status': 'ok'})
    except Exception as e:
        return JsonResponse({'status': 'error', 'message': str(e)}, status=400)

@login_required
def load_inventory_api(request):
    """Загружает инвентарь и баланс пользователя"""
    try:
        profile = Profile.objects.get(user=request.user)
        inventory = Inventory.objects.filter(user=request.user).select_related('item')
        
        inventory_data = [{
            'name': inv.item.name,
            'image': inv.item.image,
            'rarity': inv.item.rarity
        } for inv in inventory]
        
        return JsonResponse({
            'balance': float(profile.balance),
            'inventory': inventory_data
        })
    except Exception as e:
        return JsonResponse({'status': 'error', 'message': str(e)}, status=400)