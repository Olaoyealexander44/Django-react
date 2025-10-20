# Class: CreateUserView
from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from ..serializers import UserSerializer
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Note
from ..serializers import NoteSerializer
from django.conf import settings

class NoteListCreate(generics.ListCreateAPIView):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Note.objects.filter(author=user) 

    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(author=self.request.user) 
        else:
            print(serializer.errors)

class NoteDelete(generics.DestroyAPIView):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Note.objects.filter(author=user) 

class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all() 
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        user = serializer.save()
        if settings.DEBUG:
            raw_pwd = self.request.data.get('password') or ''
            masked = '*' * len(raw_pwd)
            print(f"Registered user: {user.username} (password length: {len(raw_pwd)}, masked: {masked})")
# Create your views here.
