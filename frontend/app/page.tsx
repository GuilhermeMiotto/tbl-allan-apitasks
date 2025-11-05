'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, PencilIcon, TrashIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

const API_BASE_URL = 'http://localhost:3001'

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pendente' | 'concluida'>('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [newTask, setNewTask] = useState({ title: '', description: '' })

  useEffect(() => {
    fetchTasks()
  }, [])

  useEffect(() => {
    filterTasks()
  }, [tasks, filter])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/tasks`)
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterTasks = () => {
    if (filter === 'all') {
      setFilteredTasks(tasks)
    } else if (filter === 'pendente') {
      setFilteredTasks(tasks.filter(task => !task.completed))
    } else {
      setFilteredTasks(tasks.filter(task => task.completed))
    }
  }

  const createTask = async () => {
    if (!newTask.title.trim()) return

    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask)
      })
      
      if (response.ok) {
        setNewTask({ title: '', description: '' })
        fetchTasks()
      }
    } catch (error) {
      console.error('Erro ao criar tarefa:', error)
    }
  }

  const updateTask = async (taskData: Partial<Task>) => {
    if (!editingTask) return

    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${editingTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      })
      
      if (response.ok) {
        setIsModalOpen(false)
        setEditingTask(null)
        fetchTasks()
      }
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error)
    }
  }

  const deleteTask = async (id: number) => {
    if (!confirm('Tem certeza que deseja deletar esta tarefa?')) return

    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchTasks()
      }
    } catch (error) {
      console.error('Erro ao deletar tarefa:', error)
    }
  }

  const toggleTaskStatus = async (task: Task) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, completed: !task.completed })
      })
      
      if (response.ok) {
        fetchTasks()
      }
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
    }
  }

  const openEditModal = (task: Task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const getFilterTitle = () => {
    switch (filter) {
      case 'pendente': return 'Tarefas Pendentes'
      case 'concluida': return 'Tarefas Concluídas'
      default: return 'Todas as Tarefas'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">
            📋 Task Manager
          </h1>
        </div>

        {/* Add Task Section */}
        {/* Add Task Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Nova Tarefa</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Título da tarefa"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-black placeholder-gray-500"
            />
            <textarea
              placeholder="Descrição (opcional)"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none text-black placeholder-gray-500"
            />
            <button
              onClick={createTask}
              disabled={!newTask.title.trim()}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlusIcon className="w-5 h-5" />
              Adicionar Tarefa
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 border-2 ${
              filter === 'all'
                ? 'bg-blue-600 text-white shadow-lg border-blue-600'
                : 'bg-white text-black hover:bg-gray-100 shadow-md border-gray-400'
            }`}
          >
            📋 Todas ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('pendente')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 border-2 ${
              filter === 'pendente'
                ? 'bg-orange-600 text-white shadow-lg border-orange-600'
                : 'bg-white text-black hover:bg-gray-100 shadow-md border-gray-400'
            }`}
          >
            ⏰ Pendentes ({tasks.filter(t => !t.completed).length})
          </button>
          <button
            onClick={() => setFilter('concluida')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 border-2 ${
              filter === 'concluida'
                ? 'bg-green-600 text-white shadow-lg border-green-600'
                : 'bg-white text-black hover:bg-gray-100 shadow-md border-gray-400'
            }`}
          >
            ✅ Concluídas ({tasks.filter(t => t.completed).length})
          </button>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-black mb-6">{getFilterTitle()}</h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-black">Carregando tarefas...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-medium text-black mb-2">Nenhuma tarefa encontrada</h3>
              <p className="text-gray-700">
                {filter === 'all' ? 'Adicione uma nova tarefa para começar!' : 'Não há tarefas nesta categoria.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={`border-2 rounded-lg p-4 transition-all duration-300 hover:shadow-md ${
                    task.completed
                      ? 'bg-green-50 border-green-300'
                      : 'bg-gray-50 border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <button
                          onClick={() => toggleTaskStatus(task)}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            task.completed
                              ? 'bg-green-600 border-green-600 text-white'
                              : 'border-gray-500 hover:border-green-500'
                          }`}
                        >
                          {task.completed && <CheckIcon className="w-4 h-4" />}
                        </button>
                        <h3 className={`font-medium ${
                          task.completed ? 'text-green-800 line-through' : 'text-black'
                        }`}>
                          {task.title}
                        </h3>
                      </div>
                      {task.description && (
                        <p className={`text-sm ml-9 ${
                          task.completed ? 'text-green-700' : 'text-gray-700'
                        }`}>
                          {task.description}
                        </p>
                      )}
                      <div className="text-xs text-gray-600 ml-9 mt-2">
                        Criada em: {new Date(task.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => openEditModal(task)}
                        className="p-2 text-blue-700 hover:bg-blue-100 rounded-lg transition-all duration-300 border border-blue-300"
                        title="Editar"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 text-red-700 hover:bg-red-100 rounded-lg transition-all duration-300 border border-red-300"
                        title="Deletar"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md border-2 border-gray-300">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-black">✏️ Editar Tarefa</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-gray-600 hover:text-black"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Título"
                value={editingTask.title}
                onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-black"
              />
              <textarea
                placeholder="Descrição"
                value={editingTask.description}
                onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-black"
              />
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={editingTask.completed}
                  onChange={(e) => setEditingTask({ ...editingTask, completed: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-2 border-gray-400 rounded focus:ring-blue-500"
                />
                <span className="text-black">Tarefa concluída</span>
              </label>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-2 border-2 border-gray-400 text-black rounded-lg hover:bg-gray-100 transition-all duration-300"
              >
                Cancelar
              </button>
              <button
                onClick={() => updateTask(editingTask)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
