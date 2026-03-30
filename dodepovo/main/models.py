# main/models.py
from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    balance = models.DecimalField(max_digits=10, decimal_places=2, default=1000)
    disclaimer_accepted = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.user.username

class Item(models.Model):
    RARITY_CHOICES = [
        ('trash', 'Не очень'),
        ('normal', 'Обычное'),
        ('decent', 'Крутое'),
    ]
    name = models.CharField(max_length=100)
    image = models.URLField()
    rarity = models.CharField(max_length=10, choices=RARITY_CHOICES, default='trash')
    
    def __str__(self):
        return self.name

class Inventory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    item = models.ForeignKey(Item, on_delete=models.CASCADE)
    obtained_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-obtained_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.item.name}"