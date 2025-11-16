from rest_framework import serializers
from .models import Plan,UserPlan

class PlanSerializer(serializers.ModelSerializer):
    class Meta:
        model=Plan
        fields=['unique_id','title','price','max_messages']

class UserPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model=UserPlan
        fields=['user','plan','used_messages','created_at','updated_at']        
