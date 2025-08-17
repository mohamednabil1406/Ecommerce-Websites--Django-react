from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, CartViewSet, SignupView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register('products', ProductViewSet, basename='products')
# CartViewSet uses manual actions:
cart_list = CartViewSet.as_view({'get':'list'})

urlpatterns = [
    path('', include(router.urls)),
    path('cart/', cart_list, name='cart'),
    path('cart/add/', CartViewSet.as_view({'post':'add'})),
    path('cart/update-qty/', CartViewSet.as_view({'post':'update_qty'})),
    path('cart/clear/', CartViewSet.as_view({'post':'clear'})),
    path('auth/signup/', SignupView.as_view()),
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
