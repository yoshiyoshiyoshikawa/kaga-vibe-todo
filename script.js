// DOM要素の取得
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');

// Todoリストの配列
let todos = [];

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    updateUI();
});

// イベントリスナーの設定
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// タスクを追加する関数
function addTodo() {
    const text = todoInput.value.trim();

    if (text === '') {
        alert('タスクを入力してください');
        return;
    }

    // 新しいTodoオブジェクトを作成
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);
    todoInput.value = '';
    todoInput.focus();

    saveTodos();
    updateUI();
}

// タスクを削除する関数
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    updateUI();
}

// タスクの完了状態を切り替える関数
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        updateUI();
    }
}

// UIを更新する関数
function updateUI() {
    // リストをクリア
    todoList.innerHTML = '';

    if (todos.length === 0) {
        emptyState.style.display = 'block';
        todoList.style.display = 'none';
        return;
    }

    emptyState.style.display = 'none';
    todoList.style.display = 'block';

    // 各Todoをリストに追加
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo(${todo.id})"
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">削除</button>
        `;

        todoList.appendChild(li);
    });
}

// ローカルストレージにTodoを保存
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// ローカルストレージからTodoを読み込み
function loadTodos() {
    const saved = localStorage.getItem('todos');
    if (saved) {
        todos = JSON.parse(saved);
    }
}

// XSS対策: HTMLをエスケープ
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
