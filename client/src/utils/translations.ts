import { Language } from '../context/LanguageContext';

export const translations = {
  en: {
    // Navbar
    blogTitle: '🚀 My Blog',
    newPost: '📝 New Post',
    logout: 'Logout',
    login: 'Login',
    registerNav: 'Register',
    welcome: 'Welcome to the blog!',
    
    // Home page
    getStarted: '🚀 Get Started!',
    getStartedDesc: 'Register to create your own posts and share your thoughts with the world.',
    noPosts: 'No posts yet.',
    beFirst: 'Be the first to share your thoughts!',
    latestPosts: 'Latest Posts',
    readMore: 'Read more →',
    
    // Auth forms
    loginTitle: 'Sign In',
    registerTitle: 'Register',
    email: 'Email',
    password: 'Password',
    username: 'Username',
    confirmPassword: 'Confirm Password',
    passwordsNotMatch: 'Passwords do not match',
    passwordTooShort: 'Password must be at least 6 characters',
    signIn: 'Sign In',
    signingIn: 'Signing In...',
    register: 'Register',
    registering: 'Registering...',
    haveAccount: 'Already have an account?',
    noAccount: 'No account?',
    
    // Post details
    author: 'Author',
    date: 'Date',
    tags: 'Tags',
    edit: 'Edit',
    delete: 'Delete',
    deleting: 'Deleting...',
    backHome: 'Back to home',
    postNotFound: 'Post not found',
    
    // Create/Edit post
    createPost: 'Create New Post',
    editPost: 'Edit Post',
    title: 'Title',
    content: 'Content',
    postTitle: 'Post title...',
    postContent: 'Write your post content...',
    tagsLabel: 'Tags (comma separated)',
    tagsHelp: 'Specify tags separated by commas for better categorization',
    publishPost: 'Publish Post',
    saveChanges: 'Save Changes',
    publishing: 'Publishing...',
    saving: 'Saving...',
    cancel: 'Cancel',
    
    // Errors
    errorLoading: 'Error loading',
    errorCreating: 'Error creating post',
    errorDeleting: 'Error deleting post',
    errorLoadingPosts: 'Error loading posts',
    errorLoadingPost: 'Error loading post',
    deleteConfirm: 'Are you sure you want to delete this post? This action cannot be undone.'
  },
  ru: {
    // Navbar
    blogTitle: '🚀 Мой Блог',
    newPost: '📝 Новый пост',
    logout: 'Выйти',
    login: 'Войти',
    registerNav: 'Регистрация',
    welcome: 'Добро пожаловать в блог!',
    
    // Home page
    getStarted: '🚀 Начните прямо сейчас!',
    getStartedDesc: 'Зарегистрируйтесь, чтобы создавать свои посты и делиться мыслями с миром.',
    noPosts: 'Пока нет ни одного поста.',
    beFirst: 'Будьте первым, кто поделится своими мыслями!',
    latestPosts: 'Последние посты',
    readMore: 'Читать далее →',
    
    // Auth forms
    loginTitle: 'Вход в систему',
    registerTitle: 'Регистрация',
    email: 'Email',
    password: 'Пароль',
    username: 'Имя пользователя',
    confirmPassword: 'Подтвердите пароль',
    passwordsNotMatch: 'Пароли не совпадают',
    passwordTooShort: 'Пароль должен быть не менее 6 символов',
    signIn: 'Войти',
    signingIn: 'Вход...',
    register: 'Зарегистрироваться',
    registering: 'Регистрация...',
    haveAccount: 'Уже есть аккаунт?',
    noAccount: 'Нет аккаунта?',
    
    // Post details
    author: 'Автор',
    date: 'Дата',
    tags: 'Теги',
    edit: 'Редактировать',
    delete: 'Удалить',
    deleting: 'Удаление...',
    backHome: 'Вернуться на главную',
    postNotFound: 'Пост не найден',
    
    // Create/Edit post
    createPost: 'Создать новый пост',
    editPost: 'Редактировать пост',
    title: 'Заголовок',
    content: 'Содержание',
    postTitle: 'Введите заголовок поста...',
    postContent: 'Напишите содержание вашего поста...',
    tagsLabel: 'Теги (через запятую)',
    tagsHelp: 'Укажите теги через запятую для лучшей категоризации',
    publishPost: 'Опубликовать пост',
    saveChanges: 'Сохранить изменения',
    publishing: 'Публикация...',
    saving: 'Сохранение...',
    cancel: 'Отмена',
    
    // Errors
    errorLoading: 'Ошибка при загрузке',
    errorCreating: 'Ошибка при создании поста',
    errorDeleting: 'Ошибка при удалении поста',
    errorLoadingPosts: 'Ошибка при загрузке постов',
    errorLoadingPost: 'Ошибка при загрузке поста',
    deleteConfirm: 'Вы уверены, что хотите удалить этот пост? Это действие не может быть отменено.'
  }
};

export const getTranslation = (language: Language, key: keyof typeof translations.en): string => {
  return translations[language][key] || translations.en[key];
};
