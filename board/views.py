from django.shortcuts import render, redirect, get_object_or_404
from .models import Project, Task
from django.http import JsonResponse


def project_list(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        if name:
            Project.objects.create(name=name)
        return redirect('project_list')

    projects = Project.objects.all().order_by('-created_at')
    return render(request, 'board/project_list.html', {'projects': projects})


def add_project(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        if name:
            project = Project.objects.create(name=name)
            return JsonResponse({'id': project.id, 'name': project.name})


def edit_project(request, project_id):
    if request.method == 'POST':
        name = request.POST.get('name')
        if name:
            Project.objects.filter(id=project_id).update(name=name)
        return JsonResponse({'success': True})


def delete_project(request, project_id):
    if request.method == 'POST':
        Project.objects.filter(id=project_id).delete()
        return JsonResponse({'success': True})


def board_view(request, project_id):
    project = get_object_or_404(Project, id=project_id)
    tasks = project.tasks.all()
    projects = Project.objects.all().order_by('-created_at')

    return render(request, 'board/board.html', {
        'project': project,
        'tasks': tasks,
        'projects': projects,
    })
def add_task(request):
    if request.method == 'POST':
        title = request.POST.get('title')
        status = request.POST.get('status')
        project_id = int(request.POST.get('project_id'))

        task = Task.objects.create(
            title=title,
            status=status,
            project_id=project_id
        )
        return JsonResponse({'id': task.id, 'title': task.title})

def update_task(request):
    if request.method == 'POST':
        task_id = int(request.POST.get('task_id'))
        status = request.POST.get('status')

        Task.objects.filter(id=task_id).update(status=status)
        return JsonResponse({'success': True})


def edit_task(request):
    if request.method == 'POST':
        task_id = int(request.POST.get('task_id'))
        title = request.POST.get('title')
        if title:
            Task.objects.filter(id=task_id).update(title=title)
        return JsonResponse({'success': True})


def delete_task(request):
    if request.method == 'POST':
        task_id = int(request.POST.get('task_id'))
        Task.objects.filter(id=task_id).delete()
        return JsonResponse({'success': True})
