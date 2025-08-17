from django.contrib import admin
from .models import Product, Cart, CartItem


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('title', 'brand', 'price', 'stock', 'created_at')
    list_filter = ('brand', 'created_at')
    search_fields = ('title', 'brand')
    ordering = ('-created_at',)


class CartItemInline(admin.TabularInline):  # Show CartItems inside Cart
    model = CartItem
    extra = 1


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ('user', 'created_at', 'is_active', 'total')
    list_filter = ('is_active', 'created_at')
    search_fields = ('user__username',)
    inlines = [CartItemInline]   # inline relation for CartItems


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ('cart', 'product', 'quantity', 'subtotal')
    list_filter = ('cart', 'product')
    search_fields = ('product__title', 'cart__user__username')
