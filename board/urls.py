from django.urls import path
from . import views

urlpatterns = [
    path('', views.project_list, name='project_list'),
    path('project/<int:project_id>/', views.board_view, name='board'),
    path('add-task/', views.add_task, name='add_task'),
    path('update-task/', views.update_task, name='update_task'),
    path('edit-task/', views.edit_task, name='edit_task'),
    path('delete-task/', views.delete_task, name='delete_task'),
    path('add-project/', views.add_project, name='add_project'),
    path('edit-project/<int:project_id>/', views.edit_project, name='edit_project'),
    path('delete-project/<int:project_id>/', views.delete_project, name='delete_project'),
]
