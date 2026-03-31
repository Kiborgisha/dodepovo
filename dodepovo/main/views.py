# main/views.py
from django.shortcuts import render, redirect
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.http import JsonResponse
from django.views.decorators.http import require_POST
import json
from .models import Profile, Item, Inventory
from .forms import RegisterForm, LoginForm

def disclaimer_view(request):
    """Страница дисклеймера"""
    if request.method == 'POST':
        if request.user.is_authenticated:
            profile, _ = Profile.objects.get_or_create(user=request.user)
            profile.disclaimer_accepted = True
            profile.save()
        return redirect('index')
    return render(request, 'disclaimer.html')

def register_view(request):
    """Регистрация"""
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            Profile.objects.create(user=user, balance=1000)
            messages.success(request, f'🎉 Аккаунт "{user.username}" создан! Войдите.')
            return redirect('login')
    else:
        form = RegisterForm()
    return render(request, 'register.html', {'form': form})

def login_view(request):
    """Авторизация"""
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(request, username=username, password=password)
            if user:
                login(request, user)
                messages.success(request, 'Вход выполнен!')
                return redirect('index')
            else:
                messages.error(request, 'Неверный логин или пароль')
    else:
        form = LoginForm()
    return render(request, 'login.html', {'form': form})
    @login_required
    def logout_view(request):
        """Выход"""
        logout(request)
        
        # Очищаем все сообщения перед редиректом
        storage = messages.get_messages(request)
        storage.used = True
        
        return redirect('login')

@login_required
def logout_view(request):
    """Выход"""
    logout(request)
    return redirect('login')

@login_required
def index(request):
    """Главная страница"""
    profile, _ = Profile.objects.get_or_create(user=request.user)
    if not profile.disclaimer_accepted:
        return redirect('disclaimer')
    
    return render(request, 'main.html', {
        'balance': float(profile.balance),
        'username': request.user.username,
    })

# === API ДЛЯ СОХРАНЕНИЯ ДАННЫХ ===

@login_required
@require_POST
def save_inventory_api(request):
    """Сохраняет баланс и инвентарь пользователя"""
    try:
        data = json.loads(request.body)
        profile = Profile.objects.get(user=request.user)
        
        # Сохраняем баланс
        profile.balance = data.get('balance', profile.balance)
        profile.save()
        
        # Сохраняем инвентарь
        inventory_data = data.get('inventory', [])
        Inventory.objects.filter(user=request.user).delete()
        
        for item_data in inventory_data:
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
    """Загружает баланс и инвентарь пользователя"""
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
from django.contrib import messages

