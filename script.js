const list1 = window.animeList || [];
const list2 = window.animeListV2 || [];
const list3 = window.animeListV3 || [];

const animeData = [...list1, ...list2, ...list3];



let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];


let plyrPlayerInstance = null;
let YTPlayer;
let isYouTubeAPIReady = false;



const supportedLanguages = [
    { code: 'ar', name: 'العربية (Arabic)', native: 'العربية' },
    { code: 'en', name: 'الإنجليزية (English)', native: 'English' },
    { code: 'es', name: 'الإسبانية (Spanish)', native: 'Español' },
    { code: 'ja', name: 'اليابانية (Japanese)', native: '日本語' },
];
// حالة قائمة اللغات الموسعة (Menu Modal)
const LANGUAGE_MENU_MODAL_ID = 'languageMenuModal';


const translations = {

    ar: {
        'featured_title': 'شاهد الآن',
        'now_showing': 'يُعرض الآن',
        // ❌ تم حذف 'movies_series' وتم استبداله بـ 'محتوى'
        'movies_series': 'انميات عشوائيه',
        'top_rated': 'أعلى التقييمات',
        'drama_thriller': 'دراما وإثارة',
        'action_adventure': 'أكشن ومغامرات', 
        'sci_fi': 'خيال علمي', 
        'comedy_romance': 'كوميديا ورومانسية', 
        'watch_now': 'شاهد الآن',
        'details': 'التفاصيل',
        'info_title': 'معلومات إضافية',
        'type_title': 'النوع',
        'status_title': 'الحالة',
        'rating_title': 'التقييم',
        'quality_title': 'الجودة',
        // ❌ تم حذف 'series_status' و 'movie_status'
        'series_status': 'مستمر',
        'movie_status': 'مكتمل',
        'episode_list': 'قائمة الحلقات',
        'back_to_list': 'العودة لقائمة الحلقات',
        'episode': 'الحلقة',
        'no_title': 'بدون عنوان',
        'add_to_watchlist': 'أضف لقائمة المشاهدة',
        'remove_wl': 'إزالة من قائمة المشاهدة',
        'watchlist_empty': 'قائمة المشاهدة فارغة! أضف بعض الأنميات للمتابعة 🍿',
        'watchlist_title': 'قائمة المشاهدة',
        'login': 'تسجيل الدخول',
        'logout': 'تسجيل خروج',
        'no_results': 'لا توجد نتائج',
        'language_selection': 'اختر لغتك (Select Your Language)',
        'search_placeholder': 'بحث...',
        'search_results_for': 'نتائج البحث عن',
        'no_video_source': 'لم يتم تحديد مصدر الفيديو للحلقة.',
        'error_title': 'خطأ',
        'error_unexpected': 'حدث خطأ غير متوقع أثناء تحميل الصفحة.',
        'back_to_home': 'العودة للصفحة الرئيسية',
        'note_lang_change': '*تغيير اللغة يحتاج إلى دعم نصوص متعددة اللغات في بيانات الأنمي.',
        'no_anime_data': 'لا توجد بيانات أنمي لعرضها.',
        'not_found': 'لم يتم العثور على العمل',
        'episode_not_found': 'حلقة غير موجودة',
        'no_anime_added': 'لم يتم اضافة انميات بعد...👀',
        'section_empty': 'قسم الانميات فارغ الآن',
        'section_moved': 'تم نقل جميع الانميات إلى الصفحة الرئيسية لسهولة الوصول إليها.',
        'login_title': 'تسجيل الدخول',
        'login_user_label': 'اسم المستخدم', 
        'login_pass_label': 'كلمة المرور',
        'login_btn': 'تسجيل الدخول',
        'register_title': 'إنشاء حساب',
        'register_user_label': 'اسم المستخدم', 
        'register_pass_label': 'كلمة المرور', 
        'register_pass2_label': 'تأكيد كلمة المرور',
        'register_btn': 'تسجيل',
        'cancel_btn': 'إلغاء',
        'reset_title': 'تغيير كلمة المرور؟', 
        'reset_user_label': 'اسم المستخدم', 
        'reset_old_pass': 'كلمة المرور القديمة',
        'reset_new_pass': 'كلمة المرور الجديدة',
        'reset_confirm_btn': 'تأكيد التغيير',
        'or_with_email': 'سجّل الدخول للمتابعة', 
        'login_required': 'الرجاء تسجيل الدخول للمشاهدة.',
        'no_account': 'ليس لديك حساب؟',
        'have_account': 'هل لديك حساب بالفعل؟',
        'welcome_msg': 'مرحباً بعودتك! سجل الدخول للمتابعة.',
        'create_acc_msg': 'انضم إلينا الآن لمشاهدة مكتبتنا الكاملة.',
        'invalid_credentials': 'خطأ في اسم المستخدم أو كلمة المرور.', 
        'password_criteria': 'كلمة المرور يجب أن تكون بين 6 و 30 حرفاً.', 
        'user_exists': 'اسم المستخدم هذا مستخدم بالفعل.', 
        'no_user_found': 'لم يتم العثور على مستخدم بهذا الاسم.', 
        'register_success': 'تم إنشاء الحساب وتسجيل الدخول بنجاح.', 
        'guest_login': 'الدخول المباشر', 
        'reset_old_pass_incorrect': 'كلمة المرور القديمة غير صحيحة.', 
        'reset_success': 'تم تغيير كلمة المرور بنجاح. يرجى تسجيل الدخول مجدداً.', 
    },
    // ترجمة إلى الإنجليزية (English)
    en: {
        'featured_title': 'Watch Now',
        'now_showing': 'Now Showing',
        // ❌ تم حذف 'movies_series' وتم استبداله بـ 'Content'
        'movies_series': 'Content',
        'top_rated': 'Top Rated',
        'drama_thriller': 'Drama & Thriller',
        'action_adventure': 'Action & Adventure', 
        'sci_fi': 'Sci-Fi', 
        'comedy_romance': 'Comedy & Romance', 
        'watch_now': 'Watch Now',
        'details': 'Details',
        'info_title': 'Additional Information',
        'type_title': 'Type',
        'status_title': 'Status',
        'rating_title': 'Rating',
        'quality_title': 'Quality',
        // ❌ تم حذف 'series_status' و 'movie_status'
        'series_status': 'Ongoing',
        'movie_status': 'Completed',
        'episode_list': 'Episodes List',
        'back_to_list': 'Back to Episodes List',
        'episode': 'Episode',
        'no_title': 'No Title',
        'add_to_watchlist': 'Add to Watchlist',
        'remove_wl': 'Remove WL',
        'watchlist_empty': 'Watchlist is empty! Add some anime to follow 🍿',
        'watchlist_title': 'Watchlist',
        'login': 'Sign In',
        'logout': 'Sign Out',
        'no_results': 'No results',
        'language_selection': 'Select Your Language',
        'search_placeholder': 'Search for anime or movie...',
        'search_results_for': 'Search results for',
        'no_video_source': 'Video source not specified for the episode.',
        'error_title': 'Error',
        'error_unexpected': 'An unexpected error occurred while loading the page.',
        'back_to_home': 'Back to Home Page',
        'note_lang_change': '*Language change requires multilingual text support in anime data.',
        'no_anime_data': 'No anime data to display.',
        'not_found': 'Content Not Found',
        'episode_not_found': 'Episode Not Found',
        'no_anime_added': 'No anime added yet...👀',
        'section_empty': 'Anime section is currently empty',
        'section_moved': 'All anime has been moved to the home page for easy access.',
        'login_title': 'Sign In',
        'login_user_label': 'Username',
        'login_pass_label': 'Password',
        'login_btn': 'Sign In',
        'register_title': 'Create Account',
        'register_user_label': 'Username',
        'register_pass_label': 'Password',
        'register_pass2_label': 'Confirm Password',
        'register_btn': 'Register',
        'cancel_btn': 'Cancel',
        'reset_title': 'Change password', 
        'reset_user_label': 'Username', 
        'reset_old_pass': 'Old Password',
        'reset_new_pass': 'New Password',
        'reset_confirm_btn': 'Confirm Change',
        'or_with_email': 'Sign in to Continue', 
        'login_required': 'Please sign in to watch.',
        'no_account': 'Don\'t have an account?',
        'have_account': 'Already have an account?',
        'welcome_msg': 'Welcome back! Sign in to continue watching.',
        'create_acc_msg': 'Join us now to access our full library.',
        'invalid_credentials': 'Error: Invalid username or password.', 
        'password_criteria': 'Password must be between 6 and 30 characters.', 
        'user_exists': 'This username is already in use.', 
        'no_user_found': 'No user found with this username.', 
        'register_success': 'Account created and signed in successfully.', 
        'guest_login': 'Direct Access', 
        'reset_old_pass_incorrect': 'Old password is incorrect.', 
        'reset_success': 'Password changed successfully. Please sign in again.', 
    },
    // ترجمة إلى الإسبانية (Spanish) - مثال إضافي
    es: {
        'featured_title': 'Ver Ahora',
        'now_showing': 'En Emisión',
        // ❌ تم حذف 'movies_series' وتم استبداله بـ 'Contenido'
        'movies_series': 'Contenido',
        'top_rated': 'Mejor Calificado',
        'drama_thriller': 'Drama y Suspenso',
        'action_adventure': 'Acción y Aventura', 
        'sci_fi': 'Ciencia Ficción', 
        'comedy_romance': 'Comedia y Romance', 
        'watch_now': 'Ver Ahora',
        'details': 'Detalles',
        'info_title': 'Información Adicional',
        'type_title': 'Tipo',
        'status_title': 'Estado',
        'rating_title': 'Calificación',
        'quality_title': 'Calidad',
        // ❌ تم حذف 'series_status' و 'movie_status'
        'series_status': 'En Curso',
        'movie_status': 'Completado',
        'episode_list': 'Lista de Episodios',
        'back_to_list': 'Volver a la Lista de Episodios',
        'episode': 'Episodio',
        'no_title': 'Sin Título',
        'add_to_watchlist': 'Añadir a la Lista',
        'remove_wl': 'Eliminar de la Lista',
        'watchlist_empty': '¡La lista está vacía! Añade un anime para seguir 🍿',
        'watchlist_title': 'Mi Lista',
        'login': 'Iniciar Sesión',
        'logout': 'Cerrar Sesión',
        'no_results': 'No hay resultados',
        'language_selection': 'Selecciona tu Idioma',
        'search_placeholder': 'Buscar anime o película...',
        'search_results_for': 'Resultados de la búsqueda para',
        'no_video_source': 'Fuente de vídeo no especificada para el episodio.',
        'error_title': 'Error',
        'error_unexpected': 'Ocurrió un error inesperado al cargar la página.',
        'back_to_home': 'Volver a la página de inicio',
        'note_lang_change': '*El cambio de idioma requiere compatibilidad con texto multilingüe en los datos del anime.',
        'no_anime_data': 'No hay datos de anime para mostrar.',
        'not_found': 'Contenido no encontrado',
        'episode_not_found': 'Episodio no encontrado',
        'no_anime_added': 'Aún no se ha añadido anime...👀',
        'section_empty': 'La sección de anime está vacía',
        'section_moved': 'Todo el anime se ha movido a la página de inicio para facilitar el acceso.',
        'login_title': 'Iniciar Sesión',
        'login_user_label': 'Nombre de Usuario',
        'login_pass_label': 'Contraseña',
        'login_btn': 'Iniciar Sesión',
        'register_title': 'Crear Cuenta',
        'register_user_label': 'Nombre de Usuario',
        'register_pass_label': 'Contraseña', 
        'register_pass2_label': 'Confirmar Contraseña',
        'register_btn': 'Registrarse',
        'cancel_btn': 'Cancelar',
        'reset_title': 'Cambiar la contraseña', 
        'reset_user_label': 'Nombre de Usuario', 
        'reset_old_pass': 'Contraseña Antigua',
        'reset_new_pass': 'Nueva Contraseña',
        'reset_confirm_btn': 'Confirmar Cambio',
        'or_with_email': 'Inicia Sesión para Continuar', 
        'login_required': 'Por favor, inicia sesión para ver.',
        'no_account': '¿No tienes cuenta?',
        'have_account': '¿Ya tienes una cuenta?',
        'welcome_msg': '¡Bienvenido de nuevo! Inicia sesión para continuar.',
        'create_acc_msg': 'Únete ahora para acceder a nuestra biblioteca completa.',
        'invalid_credentials': 'Error: Invalid username or password.', 
        'password_criteria': 'La contraseña debe tener entre 6 y 30 caracteres.', 
        'user_exists': 'Este correo ya está en uso.', 
        'no_user_found': 'No se encontró ningún usuario con este nombre.', 
        'register_success': 'Cuenta creada e iniciada sesión correctamente.', 
        'guest_login': 'Acceso Directo', 
        'reset_old_pass_incorrect': 'La contraseña antigua es incorrecta.', 
        'reset_success': 'Contraseña cambiada con éxito. Por favor, inicia sesión de nuevo.', 
    },
    // ترجمة إلى الفرنسية (French)
    fr: {
        'featured_title': 'Regarder Maintenant',
        'now_showing': 'En Diffusion',
        // ❌ تم حذف 'movies_series' وتم استبداله بـ 'Contenu'
        'movies_series': 'Contenu',
        'top_rated': 'Mieux Noté',
        'drama_thriller': 'Drame et Thriller',
        'action_adventure': 'Action et Aventure', 
        'sci_fi': 'Science-Fiction', 
        'comedy_romance': 'Comédie et Romance', 
        'watch_now': 'Regarder',
        'details': 'Détails',
        'info_title': 'Informations Supplémentaires',
        'type_title': 'Type',
        'status_title': 'Statut',
        'rating_title': 'Évaluation',
        'quality_title': 'Qualité',
        // ❌ تم حذف 'series_status' و 'movie_status'
        'series_status': 'En Cours',
        'movie_status': 'Terminé',
        'episode_list': 'Liste des Épisodes',
        'back_to_list': 'Retour à la Liste',
        'episode': 'Épisode',
        'no_title': 'Pas de Titre',
        'add_to_watchlist': 'Ajouter à la Liste',
        'remove_wl': 'Retirer de la Liste',
        'watchlist_empty': 'La liste est vide ! Ajoutez des animes à suivre 🍿',
        'watchlist_title': 'Ma Liste',
        'login': 'Se Connecter',
        'logout': 'Se Déconnecter',
        'no_results': 'Aucun résultat',
        'language_selection': 'Sélectionnez votre Langue',
        'search_placeholder': 'Rechercher un anime ou un film...',
        'search_results_for': 'Résultats de recherche pour',
        'no_video_source': 'Source vidéo non spécifiée pour l\'épisode.',
        'error_title': 'Erreur',
        'error_unexpected': 'Une erreur inattendue s\'est produite lors du chargement de la page.',
        'back_to_home': 'Retour à la page d\'accueil',
        'note_lang_change': '*Le changement de langue nécessite une prise en charge du texte multilingue dans les données de l\'anime.',
        'no_anime_data': 'Aucune donnée d\'anime à afficher.',
        'not_found': 'Contenu Introuvable',
        'episode_not_found': 'Épisode Introuvable',
        'no_anime_added': 'Aucun anime ajouté pour l\'instant...👀',
        'section_empty': 'La section anime est actuellement vide',
        'section_moved': 'Tous les animes ont été déplacés vers la page d\'accueil pour un accès facile.',
        'login_title': 'Se Connecter',
        'login_user_label': 'Nom d\'utilisateur',
        'login_pass_label': 'Mot de Passe',
        'login_btn': 'Se Connecter',
        'register_title': 'Créer un Compte',
        'register_user_label': 'Nom d\'utilisateur ',
        'register_pass_label': 'Mot de Passe', 
        'register_pass2_label': 'Confirmer le Mot de Passe',
        'register_btn': 'S\'inscrire',
        'cancel_btn': 'Annuler',
        'reset_title': 'Changer le mot de passe', 
        'reset_user_label': 'Nom d\'utilisateur', 
        'reset_old_pass': 'Ancien Mot de Passe',
        'reset_new_pass': 'Nouveau Mot de Passe',
        'reset_confirm_btn': 'Confirmer le Changement',
        'or_with_email': 'Connectez-vous pour continuer', 
        'login_required': 'Veuillez vous connecter pour regarder.',
        'no_account': 'Vous n\'avez pas de compte ?',
        'have_account': 'Vous avez déjà un compte ?',
        'welcome_msg': 'Bon retour! Connectez-vous pour continuer à regarder.',
        'create_acc_msg': 'Rejoignez-nous maintenant pour accéder à notre bibliothèque complète.',
        'invalid_credentials': 'Erreur: Nom d\'utilisateur ou mot de passe invalide.', 
        'password_criteria': 'Le mot de passe doit contenir entre 6 et 30 caractères.', 
        'user_exists': 'Cet email est déjà utilisé.', 
        'no_user_found': 'Aucun utilisateur trouvé avec ce nom d\'utilisateur.', 
        'register_success': 'Compte créé et connecté avec succès.', 
        'guest_login': 'Accès Direct', 
        'reset_old_pass_incorrect': 'L\'ancien mot de passe est incorrect.', 
        'reset_success': 'Mot de passe changé avec succès. Veuillez vous connecter à nouveau.', 
    },
    // 🇯🇵 ترجمة إلى اليابانية (Japanese) - الجديد
    ja: {
        'featured_title': '今すぐ見る',
        'now_showing': '現在放送中',
        // ❌ تم حذف 'movies_series' وتم استبداله بـ 'コンテンツ'
        'movies_series': 'コンテンツ',
        'top_rated': '高評価',
        'drama_thriller': 'ドラマ＆スリラー',
        'action_adventure': 'アクション＆アドベンチャー', 
        'sci_fi': 'SF', 
        'comedy_romance': 'コメディ＆ロマンス', 
        'watch_now': '今すぐ見る',
        'details': '詳細',
        'info_title': '追加情報',
        'type_title': 'タイプ',
        'status_title': 'ステータス',
        'rating_title': '評価',
        'quality_title': '画質',
        // ❌ تم حذف 'series_status' و 'movie_status'
        'series_status': '継続中',
        'movie_status': '完了',
        'episode_list': 'エピソードリスト',
        'back_to_list': 'エピソードリストに戻る',
        'episode': 'エピソード',
        'no_title': 'タイトルなし',
        'add_to_watchlist': 'ウォッチリストに追加',
        'remove_wl': 'ウォッチリストから削除',
        'watchlist_empty': 'ウォッチリストは空です！いくつかのアニメを追加してください 🍿',
        'watchlist_title': 'ウォッチリスト',
        'login': 'サインイン',
        'logout': 'サインアウト',
        'no_results': '結果がありません',
        'language_selection': '言語を選択してください (Select Your Language)',
        'search_placeholder': 'アニメや映画を検索...',
        'search_results_for': '検索結果',
        'no_video_source': 'エピソードの動画ソースが指定されていません。',
        'error_title': 'エラー',
        'error_unexpected': 'ページの読み込み中に予期せぬエラーが発生しました。',
        'back_to_home': 'ホームページに戻る',
        'note_lang_change': '*言語変更には、アニメデータでの多言語テキストサポートが必要です。',
        'no_anime_data': '表示するアニメデータがありません。',
        'not_found': 'コンテンツが見つかりません',
        'episode_not_found': 'エピソードが見つかりません',
        'no_anime_added': 'まだアニメが追加されていません...👀',
        'section_empty': 'アニメセクションは現在空です',
        'section_moved': 'すべてのアニメは、簡単にアクセスできるようにホームページに移動されました。',
        'login_title': 'サインイン',
        'login_user_label': 'ユーザー名',
        'login_pass_label': 'パスワード',
        'login_btn': 'サインイン',
        'register_title': 'アカウント作成',
        'register_user_label': 'ユーザー名',
        'register_pass_label': 'パスワード', 
        'register_pass2_label': 'パスワード確認',
        'register_btn': '登録',
        'cancel_btn': 'キャンセル',
        'reset_title': 'パスワードを変更しますか？', 
        'reset_user_label': 'ユーザー名', 
        'reset_old_pass': '古いパスワード',
        'reset_new_pass': '新しいパスワード',
        'reset_confirm_btn': '変更を確定',
        'or_with_email': 'サインインして続行', 
        'login_required': '視聴するにはサインインしてください。',
        'no_account': 'アカウントをお持ちではありませんか？',
        'have_account': 'すでにアカウントをお持ちですか？',
        'welcome_msg': 'おかえりなさい！サインインして視聴を続けてください。',
        'create_acc_msg': '今すぐ参加して、すべてのライブラリにアクセスしてください。',
        'invalid_credentials': 'エラー: 無効なユーザー名またはパスワード。', 
        'password_criteria': 'パスワードは6文字から30文字の間である必要があります。', 
        'user_exists': 'このユーザー名はすでに使用されています。', 
        'no_user_found': 'このユーザー名を持つユーザーは見つかりませんでした。', 
        'register_success': 'アカウントが正常に作成され、サインインしました。', 
        'guest_login': 'ダイレクトアクセス', 
        'reset_old_pass_incorrect': '古いパスワードが正しくありません。', 
        'reset_success': 'パスワードが正常に変更されました。再度サインインしてください。', 
    },
    // دالة مساعدة للحصول على النص
    get: function(key) {
        const langCode = localStorage.getItem('appLanguage') || 'ar';
        // إرجاع النص بالعربية (ar) إذا لم يكن متاحًا في اللغة المختارة
        return this[langCode]?.[key] || this.ar[key] || `[${key}]`;
    }
};
window.T = translations;

// ===============================================
// 🔴🔴🔴 تهيئة Firebase - تم إلغاؤها 🔴🔴🔴
// ===============================================

function initializeFirebase() {
    console.warn("Firebase initialization skipped as per user request.");
    updateAuthUI(); 
}


function loadUserWatchlistFromFirestore(uid) {
    // لا تفعل شيئاً
}


function saveWatchlist() {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    // لا يوجد منطق حفظ سحابي
}


// ===============================================
// الدوال الجديدة: دعم الترجمة لأسماء الأنمي 🌐
// ===============================================

/**
 * دالة مساعدة للحصول على عنوان الأنمي باللغة الحالية.
 * تفترض أن بيانات الأنمي (item) تحتوي على كائن 'titles'
 * مثال: { ..., titles: { ar: 'اسم عربي', en: 'English Name' } }
 * @param {object} item - كائن الأنمي
 * @returns {string} - العنوان المترجم أو العنوان الافتراضي (العربية)
 */
function getAnimeTitle(item) {
    // 1. تحديد كود اللغة الحالي
    const langCode = localStorage.getItem('appLanguage') || 'ar';

    // 2. التحقق من وجود كائن العناوين
    if (!item.titles) {
        // العودة لـ 'title' الأصلي إذا لم تكن هناك ترجمات متعددة
        return item.title || T.get('no_title');
    }

    // 3. محاولة جلب العنوان باللغة الحالية
    // 💡 تمكين الدعم للغة اليابانية هنا
    const translatedTitle = item.titles[langCode];
    if (translatedTitle && translatedTitle.trim() !== '') {
        return translatedTitle;
    }

    // 4. العودة للغة العربية (الافتراضية في هذا التطبيق)
    const arTitle = item.titles.ar;
    if (arTitle && arTitle.trim() !== '') {
        return arTitle;
    }

    // 5. العودة للـ 'title' الأصلي كحل أخير
    return item.title || T.get('no_title');
}


/**
 * دالة لفتح المودال الجديد لقائمة الإعدادات/اللغات.
 */
window.openSettingsMenuModal = function() {
    // 1. إنشاء المودال إذا لم يكن موجودًا
    let modal = document.getElementById(LANGUAGE_MENU_MODAL_ID);
    if (!modal) {
        modal = document.createElement('div');
        modal.id = LANGUAGE_MENU_MODAL_ID;
        modal.className = 'menu-modal-backdrop'; // لـ CSS الـ blur
        modal.innerHTML = `
            <div class="menu-modal-content">
                <button class="menu-modal-back-btn" onclick="window.closeSettingsMenuModal()">
                    <i class="fas fa-times"></i>
                </button>
                <div id="languageMenuContent">
                    </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    // 2. تحديث المحتوى
    document.getElementById('languageMenuContent').innerHTML = renderLanguageMenu();

    // 3. عرض المودال
    modal.style.display = 'flex';
    // إخفاء قائمة الإعدادات القديمة لضمان عدم تداخلها
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
        settingsMenu.style.display = 'none';
    }
}

/**
 * دالة لإغلاق المودال الجديد لقائمة الإعدادات/اللغات.
 */
window.closeSettingsMenuModal = function() {
    const modal = document.getElementById(LANGUAGE_MENU_MODAL_ID);
    if (modal) {
        modal.style.display = 'none';
    }
}

/**
 * دالة لتغيير اللغة وتخزينها محليًا (✅ تم تفعيلها)
 * @param {string} langCode - كود اللغة (مثل 'ar', 'en')
 */
window.changeLanguage = function(langCode) {
    const language = supportedLanguages.find(l => l.code === langCode);
    if (!language) return;

    // 1. تخزين اللغة المختارة
    localStorage.setItem('appLanguage', langCode);

    // 2. إغلاق المودال الجديد
    window.closeSettingsMenuModal();

    // 3. عرض رسالة (باللغة العربية)
    showMessage(`تم تغيير لغة الواجهة إلى ${language.native}.`, 'success');

    // 4. إعادة تحميل الواجهة لعرض النصوص الجديدة
    render();

    // 🔴 التعديل هنا: إعادة تهيئة البحث لتحديث الـ Placeholder 🔴
    initSearch();
}

/**
 * دالة لعرض قائمة اللغات في القائمة المنبثقة (المودال)
 */
function renderLanguageMenu() {
    const currentLangCode = localStorage.getItem('appLanguage') || 'ar'; // اللغة الافتراضية

    // بناء قائمة اللغات
    const languagesHTML = supportedLanguages.map(lang => {
        const isActive = lang.code === currentLangCode ? 'active-lang' : '';
        return `
            <div class="lang-item ${isActive}" onclick="window.changeLanguage('${lang.code}')">
                <span class="lang-native">${lang.native}</span>
                <span class="lang-name">${lang.name}</span>
            </div>
        `;
    }).join('');

    // إضافة زر الـ Watchlist كخيار ثابت
    const watchlistButton = `
         <button class="settings-option-btn watchlist-menu-btn" onclick="window.navigateWithAnimation('#/watchlist'); window.closeSettingsMenuModal();">
             <i class="fas fa-list-ul"></i> ${T.get('watchlist_title')}
         </button>
    `;

    // 🆕 إضافة زر لعبة مسافر الفضاء
    // يتم افتراض وجود window.SpaceTravelerGame والدالة getMenuTitle() كما طلبت
    const gameButton = window.SpaceTravelerGame ? `
         <button class="settings-option-btn game-menu-btn" onclick="window.navigateWithAnimation('#/game'); window.closeSettingsMenuModal();">
             <i class="fas fa-rocket"></i> ${window.SpaceTravelerGame.getMenuTitle()}
         </button>
    ` : ''; // زر فارغ إذا لم يتم تعريف اللعبة

    // 🔴 التعديل: إلغاء زر المصادقة/تسجيل الخروج
    const authButton = `
         <button class="settings-option-btn auth-menu-btn" onclick="showMessage('تم إلغاء خاصية تسجيل الدخول', 'info'); window.closeSettingsMenuModal();">
             <i class="fas fa-user-circle"></i> ${T.get('login_title') || 'تسجيل الدخول'}
         </button>
    `;


    return `
        <div class="language-list-container">
            ${watchlistButton}
            ${gameButton} <div style="border-top: 1px solid var(--glass-border); margin: 10px 0;"></div>
            <h3 style="color:var(--primary-color); text-align:center;">${T.get('language_selection')}</h3>
            <div class="languages-list">
                ${languagesHTML}
            </div>
            <p style="font-size: 0.8em; color: var(--muted); text-align: center; margin-top: 15px;">${T.get('note_lang_change')}</p>
        </div>
    `;
}

/**
 * دالة مساعدة لتوحيد النص (مُحسّنة للبحث بالزخرفة والأحرف العربية)
 * @param {string} text - النص المراد توحيده
 * @returns {string} النص الموحد
 */
function normalizeText(text) {
    if (!text) return '';

    // 1. Normalize Unicode forms (NFKD) to strip most fancy/ornamental Latin characters
    // This converts characters like 𝕯, 𝖊 into their regular equivalents (D, e)
    let normalized = text.normalize('NFKD').toLowerCase();

    // 2. Filter out non-essential characters (keeping only letters, numbers, and spaces)
    // This removes most of the residual Zakhrafa/Tashkeel symbols.
    // \w covers [a-zA-Z0-9_] and Arabic letters in many modern browsers.
    // 💡 تم تعديل التعبير العادي ليشمل الأحرف اليابانية (Hiragana, Katakana, CJK Ideographs)
    normalized = normalized.replace(/[^\w\s\u0600-\u06FF\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');


    // 3. Arabic-specific normalization (must run AFTER NFKD)
    normalized = normalized
        .replace(/أ|إ|آ/g, 'ا') // Alif variants
        .replace(/ة/g, 'ه')     // Ta Marbuta to Ha
        .replace(/ى/g, 'ي');     // Alif Maksura to Ya (optional but improves search)

    // 4. Clean up multiple spaces and trim
    return normalized.replace(/\s+/g, ' ').trim();
}

function getYouTubeIdFromUrl(url) {
    if (!url || typeof url !== 'string' || url.includes('search_query')) return null;

    try {
        const parsedUrl = new URL(url);
        if (parsedUrl.hostname.includes('youtube.com') && parsedUrl.searchParams.get('v')) {
            return parsedUrl.searchParams.get('v');
        }
        if (parsedUrl.hostname === 'youtu.be') {
            return parsedUrl.pathname.substring(1);
        }
    } catch (e) {
        // إذا كان الرابط غير صالح أو رابط بحث
    }

    const match = url.match(/(?:youtube\.com\/(?:embed\/|v\/|watch\?v=)|youtu\.be\/|\/(?:[a-z0-9_-]{11}))([a-zA-Z0-9_-]{11})/i);
    return (match && match[1].length === 11) ? match[1] : null;
}

// ===========================================
// دالة لاستخراج مصدر فيديو Plyr ورابط التحميل (المُحدثة)
// ===========================================
function getVideoSource(episodeData) {
    let videoId = null;

    if (episodeData.youtubeId) {
        videoId = episodeData.youtubeId;
    } else if (episodeData.youtube) {
        videoId = getYouTubeIdFromUrl(episodeData.youtube);
    }

    // 1. مصدر يوتيوب
    if (videoId) {
        return {
            provider: 'youtube',
            embedId: videoId,
            // رابط وهمي للتحميل أو رابط مباشر للاختبار
            download: `https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4`
        };
    }

    // 2. مصدر مباشر (يستخدم كـ 'video' provider)
    const directLink = episodeData.videoLink || episodeData.link;
    if (directLink) {
        return {
            provider: 'video',
            embedId: directLink, // نستخدم الرابط المباشر كـ embedId
            download: directLink
        };
    }

    return null;
}


// ===============================================
// الدوال المساعدة الأساسية
// ===============================================

/**
 * دالة لعرض رسالة منسقة (مُعدلة للموقع واللون)
 * @param {string} msg - الرسالة المراد عرضها
 * @param {string} type - نوع الرسالة ('success', 'error', 'info')
 */
function showMessage(msg, type = "error") {
    // لو فيه رسالة قديمة شيلها
    const oldMsg = document.querySelector('.custom-message');
    if (oldMsg) oldMsg.remove();

    const div = document.createElement("div");
    // تم تعديل CSS لإظهار الرسالة في الأسفل بلون أبيض وأسود
    div.className = `custom-message ${type}`;

    // استخدام HTML لإضافة خط مميز للرسالة "قيد التطوير..."
    if (msg.includes('قيد التطوير...') || msg.includes('تم إلغاء خاصية')) { // 🛠️ تم إضافة شرط خاص بالإلغاء
         div.classList.add('center-message');
         div.innerHTML = `<span style="font-family: 'Amiri', serif; font-size: 1.4em;">${msg}</span>`;
    } else {
         div.textContent = msg;
    }


    document.body.appendChild(div);

    // تخفي الرسالة بعد 3 ثواني
    setTimeout(() => {
        div.style.opacity = "0";
        setTimeout(() => div.remove(), 500);
    }, 3000);
}

/**
 * دالة لعرض رسالة خطأ قياسية (تعديل: استخدام T.get())
 * @param {string} message - رسالة الخطأ
 */
function renderErrorPage(message) {
    document.getElementById('appMain').innerHTML = `
        <div class="section">
            <h2 style="color: red;">${T.get('error_title')}</h2>
            <p>${message || T.get('error_unexpected')}</p>
            <button onclick="navigateTo('#/series')" class="cta" style="margin-top: 20px;">${T.get('back_to_home')}</button>
        </div>
    `;
}



function saveWatchlist() {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
}


/**
 * دالة تحديث قائمة المفضلة في localStorage ❌ (تم تركها لا تؤدي شيئًا)
 */
function saveFavorites() {
    // تم إلغاء خاصية المفضلة
}


// ===============================================
// دوال الـ Watchlist (مُحدثة: استخدام T.get() و getAnimeTitle())
// ===============================================


window.addToWatchlist = function(itemId) {
    const itemIndex = watchlist.indexOf(itemId);
    const item = animeData.find(x => x.id === itemId);

    if (!item) return false;
    const itemTitle = getAnimeTitle(item);


    const moviePageWatchlistButton = document.getElementById(`movie-watchlist-btn-${itemId}`);

    if (itemIndex > -1) {
        // العنصر موجود: تتم الإزالة
        watchlist.splice(itemIndex, 1);

        if (moviePageWatchlistButton) {
             // 🛠️ التعديل: استخدام T.get() للنص
             moviePageWatchlistButton.innerHTML = `<i class="fas fa-list-ul"></i> ${T.get('add_to_watchlist')}`;
             moviePageWatchlistButton.classList.remove('remove-wl');
        }
        saveWatchlist(); // حفظ محلياً فقط
        return false;
    } else {
        // العنصر غير موجود: تتم الإضافة
        watchlist.push(itemId);

        if (moviePageWatchlistButton) {
             // 🛠️ التعديل: استخدام T.get() للنص
             moviePageWatchlistButton.innerHTML = `<i class="fas fa-times-circle"></i> ${T.get('remove_wl')}`;
             moviePageWatchlistButton.classList.add('remove-wl');
        }
        saveWatchlist(); // حفظ محلياً فقط
        return true;
    }
};

/**
 * التحقق مما إذا كان العنصر موجودًا في قائمة المشاهدة (لم تتغير)
 * @param {string} itemId - معرف العنصر (ID)
 * @returns {boolean}
 */
window.isWatched = function(itemId) {
    return watchlist.includes(itemId);
};

// ===============================================
// دوال المفضلة (Favorites) - ❌ تم حذف المنطق بالكامل
// ===============================================

/* ---------- Favorites Logic 💖 (المُلغاة) ---------- */
function getFavorites() {
    return []; // إرجاع قائمة فارغة دائمًا
}

function toggleFavorite(id, event) {
    // لا تفعل شيئًا، الخاصية ملغاة
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    showMessage('');
}


/**
 * التحقق مما إذا كان العنصر موجودًا في المفضلة ❌ (تم حذف المنطق بالكامل)
 * @param {string} itemId - معرف العنصر (ID)
 * @returns {boolean}
 */
window.isFavorite = function(itemId) {
    return false; // إرجاع قيمة سلبية دائمًا
};


// ===============================================
// دالة عرض صفحة الحلقة (المُعدّلة: استخدام T.get() و getAnimeTitle())
// ===============================================
function renderEpisodePage(item, epIndex, playerHTML) {
    const episodeNumber = epIndex + 1;
    // ❌ تم حذف التحقق من isItemWatched هنا لعدم الحاجة له

    // بناء قائمة الحلقات
    const episodesListHTML = item.episodes.map((ep, index) => {
        const isActive = (index === epIndex) ? 'active' : '';
        // استخدام مسار الـ Hash القياسي
        return `
            <a href="#/episode/${item.id}/${ep.episode}" class="episode-item ${isActive}">
                <span>${T.get('episode')} ${ep.episode}</span>
                <span>${ep.title || T.get('no_title')}</span>
            </a>
        `;
    }).join('');

    return `
        <div class="section" style="padding: 0;">
            <div class="episode-grid-container">

                <div class="player-column">
                    <h2 style="margin-top: 0; margin-bottom: 15px;">${getAnimeTitle(item)} - ${T.get('episode')} ${episodeNumber}</h2>
                    <div class="player-wrapper">
                        ${playerHTML}
                    </div>

                    <div class="player-actions">
                        <a href="#/movie/${item.id}" class="back-to-movie-btn">
                            <i class="fas fa-list"></i> ${T.get('back_to_list')}
                        </a>
                        </div>
                </div>

                <div class="list-column">
                    <h3 style="color:var(--primary-color); margin-top: 50px;">${T.get('episode_list')}</h3>
                    <div class="episodes-list-box" id="dynamicEpisodeList">
                        ${episodesListHTML}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ===============================================
// دالة تهيئة المشغل عند فتح الصفحة لأول مرة (المُحدثة: استخدام T.get())
// ===============================================
function initEpisodePage(item, epIndex) {
    // 🔴 تم إلغاء التحقق من تسجيل الدخول 🔴

    const episodeData = item.episodes[epIndex];
    const sourceData = getVideoSource(episodeData);

    if (!sourceData) {
         document.getElementById('appMain').innerHTML = `<div class="section"><h2>${T.get('error_title')}</h2><p>${T.get('no_video_source')}</p></div>`;
         return;
    }

    // بناء كود مشغل Plyr
    let playerHTML = '';
    if (sourceData.provider === 'youtube') {
        playerHTML = `<div id="plyr-player" data-plyr-provider="youtube" data-plyr-embed-id="${sourceData.embedId}"></div>`;
    } else if (sourceData.provider === 'video') {
        playerHTML = `
            <video id="plyr-player" controls crossorigin playsinline>
                <source src="${sourceData.embedId}" type="video/mp4" />
            </video>
        `;
    } else {
        playerHTML = `<div style="padding:100px;text-align:center;">${T.get('unsupported_video_source') || 'لا يوجد مصدر فيديو مدعوم'}</div>`;
    }


    // عرض الهيكل الأساسي للصفحة
    document.getElementById('appMain').innerHTML = renderEpisodePage(item, epIndex, playerHTML);

    // تهيئة Plyr
    const playerElement = document.getElementById('plyr-player');
    if (playerElement) {
        if(plyrPlayerInstance) {
            plyrPlayerInstance.destroy();
            plyrPlayerInstance = null;
        }

        plyrPlayerInstance = new Plyr('#plyr-player', {
            controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen'],
        });

        // حل مشكلة ملء الشاشة وتوجيه الشاشة للأندرويد
        plyrPlayerInstance.on('enterfullscreen', () => {
            if (screen.orientation && screen.orientation.lock) {
                screen.orientation.lock('landscape').catch((e) => {
                    console.warn("Screen orientation lock failed:", e);
                });
            }
        });

        plyrPlayerInstance.on('exitfullscreen', () => {
            if (screen.orientation && screen.orientation.unlock) {
                screen.orientation.unlock();
            }
        });

        // تحديث تظليل الحلقة النشطة
        const listContainer = document.getElementById('dynamicEpisodeList');
        if (listContainer) {
            listContainer.querySelectorAll('.episode-item').forEach((el, index) => {
                if (index === epIndex) {
                     el.classList.add('active');
                     el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
        }
    } else {
        console.error('Plyr container not found after rendering.');
    }
}


// ===============================================
// دالة تبديل الحلقة الرئيسية (المُعدَّلة: استخدام T.get() و getAnimeTitle())
// ===============================================
window.switchEpisode = function(animeId, episodeNumber) {
    // 🔴 تم إلغاء التحقق من تسجيل الدخول 🔴
    
    const item = animeData.find(x => x.id === animeId);
    const epIndex = episodeNumber - 1;
    const episodeData = item.episodes[epIndex];

    if (!item || !episodeData) return;

    // 1. استخراج مصدر الفيديو ورابط التحميل
    const sourceData = getVideoSource(episodeData);

    if (!sourceData) {
        showMessage(T.get('no_video_source'), 'error');
        return;
    }

    // 2. تحديث Plyr Player
    if (plyrPlayerInstance) {
        let newSource;
        if (sourceData.provider === 'youtube') {
            newSource = {
                type: 'video',
                sources: [{ src: sourceData.embedId, provider: 'youtube' }]
            };
        } else if (sourceData.provider === 'video') {
            newSource = {
                type: 'video',
                sources: [{ src: sourceData.embedId, type: 'video/mp4' }]
            };
        }

        if (newSource) {
            plyrPlayerInstance.source(newSource);
            plyrPlayerInstance.play();
        } else {
             showMessage('نوع مصدر الفيديو غير مدعوم للتبديل الديناميكي.', 'error');
             return;
        }

    } else {
        // إذا لم يكن المشغل مهيأ، أعد توجيه لتهيئة الصفحة والمشغل
        navigateTo(`#/episode/${animeId}/${episodeNumber}`);
        return;
    }

    // 3. تحديث مسار الـ URL بدون تفعيل حدث الـ hashchange
    const newHash = `#/episode/${animeId}/${episodeNumber}`;
    if (location.hash !== newHash) {
        window.history.pushState(null, null, newHash);
    }

    // 4. تحديث زر قائمة المشاهدة وعنوان الصفحة
    const titleHeader = document.querySelector('.player-column h2');
    if(titleHeader) {
         titleHeader.textContent = `${getAnimeTitle(item)} - ${T.get('episode')} ${episodeNumber}`;
    }

    // 5. تحديث تظليل الحلقة النشطة في القائمة
    const listContainer = document.getElementById('dynamicEpisodeList');
    if (listContainer) {
        listContainer.querySelectorAll('.episode-item').forEach((el, index) => {
            el.classList.remove('active');
            if (index === epIndex) {
                 el.classList.add('active');
            }
        });
        const activeItem = listContainer.querySelector('.episode-item.active');
        if (activeItem) {
            activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}


/* ------------------------------------------- */
// ... (الدوال الأخرى لم تتغير)

/* ------------------------- Simple SPA + Data (sample) ------------------------- */
function navigateTo(hash) {
    window.location.hash = hash;
}


// 🔴 الدالة الجديدة: إخفاء كل الـ Overlays النشطة 🔴
function hideAllCardOverlays(event) {
    document.querySelectorAll('.card.active').forEach(card => {
        // إذا كان النقر داخل الكارد النشط، لا تخفيه.
        if (event && card.contains(event.target)) return;
        card.classList.remove('active');
    });
}
// ------------------------------------------------------------------------

/* --- الدوال المُصلحة لزر JOIN وزر Sign --- */
function showAppWithAnimation() {
    const splash = document.getElementById('splashScreen');
    const app = document.querySelector('.app');
    const settingsControls = document.getElementById('settingsControls'); // العنصر الجديد

    if (splash) {
        splash.style.opacity = '0';
        splash.style.pointerEvents = 'none';

        setTimeout(() => {
            splash.style.display = 'none';
            document.body.style.overflowY = 'auto';
             // إظهار زر الإعدادات بعد إخفاء شاشة الترحيب
            if (settingsControls) {
                settingsControls.style.display = 'flex'; // 💡 تم التعديل إلى 'flex' ليتناسب مع CSS
            }
        }, 800);

    }

    if (app) {
        app.classList.add('page-animate');
    }

    window.location.hash = '#/home';
}
function validateAndJoin() {
    const splashName = document.getElementById('splashName');
    const splashAge = document.getElementById('splashAge');
    const splashReason = document.getElementById('splashReason');

    if (!splashName || !splashAge || !splashReason) {
         showAppWithAnimation();
         return;
    }

    if (splashName.value.trim() === '' ||
        splashAge.value.trim() === '' ||
        splashReason.value.trim() === '') {

        showMessage('الرجاء إكمال جميع الحقول.', 'error');
        return;
    }

    showAppWithAnimation();
}


// --- ربط الدوال بعد تحميل محتوى الصفحة (تم دمجها)---
document.addEventListener('DOMContentLoaded', () => {
    const splashLoginBtn = document.getElementById('splashLoginBtn');
    const signInBtn = document.getElementById('signInBtn');

    if (splashLoginBtn) {
        splashLoginBtn.addEventListener('click', validateAndJoin);
    }

    if (signInBtn) {
        signInBtn.addEventListener('click', showAppWithAnimation);
    }

    const logoBtn = document.getElementById('logoBtn');
    if (logoBtn) {
        logoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const main = document.getElementById('appMain');
            if (main) {
                main.classList.remove('page-animate');
                void main.offsetWidth;
                main.classList.add('page-animate');
            }
            window.location.hash = '#/home';
        });
    }

    window.navigateWithAnimation = function(hash) {
      const main = document.getElementById('appMain');
      if (main) {
        main.classList.remove('page-animate');
        void main.offsetWidth;
        main.classList.add('page-animate');
      }
      window.location.hash = hash;
    }

    // التحكم في قائمة الإعدادات (Settings Menu)
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsMenu = document.getElementById('settingsMenu');

    // 🔴 التعديل: تغيير نص زر الإعدادات إلى أيقونة المنيو وربطه بالمودال الجديد 🌐

    if (settingsBtn) {
        // تغيير النص الافتراضي إلى أيقونة المنيو عند التحميل
        settingsBtn.innerHTML = '<i class="fas fa-bars"></i>';

        // 1. ربط زر الإعدادات لفتح المودال الجديد
        settingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.openSettingsMenuModal();
        });
    }
});

/* ---------- Renderers ---------- */

// ===============================================
// دالة renderHome (تعديل: استخدام T.get() و getAnimeTitle() وتوزيع الأقسام)
// ===============================================
function renderHome() {
    const main = document.getElementById('appMain');
    
    // ✨ يتم استخدام `normalizeText` هنا للعثور على العنصر - نستخدم العنوان العربي الافتراضي للبحث الأولي
    // 💡 افتراض: أن أول أنمي (أو "قاتل الشياطين") هو المميز، مع دعم العناوين المترجمة.
    const featured = animeData.find(item => normalizeText(item.titles?.ar || item.title) === normalizeText('قاتل الشياطين')) || animeData[0];

    if (!featured) {
         main.innerHTML = `<div class="section" style="text-align:center;padding:50px;"><h2>${T.get('no_anime_data')}</h2></div>`;
         return;
    }

    // 🛠️ منطق توزيع الأنميات على أقسام متعددة
    const itemsCopy = [...animeData];
    // إزالة الأنمي المميز من القائمة لتجنب التكرار في الأقسام
    const filteredItems = itemsCopy.filter(item => item.id !== featured.id);

    // دالة مساعدة لتحديد عناصر قسم معين وإزالتها من القائمة المتبقية
    const getSectionItems = (list, filterFn, count) => {
        const sectionItems = list.filter(filterFn).slice(0, count);
        const sectionIds = sectionItems.map(x => x.id);
        const remaining = list.filter(item => !sectionIds.includes(item.id));
        return { sectionItems, remaining };
    };
    
    let remainingItems = filteredItems;

    // 1. قسم يُعرض الآن (أحدث 30)
    let nowShowingResult = getSectionItems(remainingItems, (x) => true, 30);
    const nowShowingItems = nowShowingResult.sectionItems;
    remainingItems = nowShowingResult.remaining;
    
    // 2. أعلى التقييمات (20 عنصر)
    const topRatedItems = [...remainingItems].sort((a, b) => b.rating - a.rating).slice(0, 20);
    const topRatedIds = topRatedItems.map(x => x.id);
    remainingItems = remainingItems.filter(item => !topRatedIds.includes(item.id));

    // 3. أكشن ومغامرات (Action & Adventure) 🆕
    let actionAdventureResult = getSectionItems(remainingItems, (x) => 
        x.genre && (x.genre.includes('أكشن') || x.genre.includes('مغامرات') || x.genre.includes('Action') || x.genre.includes('Adventure')), 25);
    const actionAdventureItems = actionAdventureResult.sectionItems;
    remainingItems = actionAdventureResult.remaining;

    // 4. دراما وإثارة (Drama & Thriller)
    let dramaThrillerResult = getSectionItems(remainingItems, (x) => 
        x.genre && (x.genre.includes('دراما') || x.genre.includes('إثارة') || x.genre.includes('Drama') || x.genre.includes('Thriller')), 25);
    const dramaThrillerItems = dramaThrillerResult.sectionItems;
    remainingItems = dramaThrillerResult.remaining;
    
    // 5. كوميديا ورومانسية (Comedy & Romance) 🆕
    let comedyRomanceResult = getSectionItems(remainingItems, (x) => 
        x.genre && (x.genre.includes('كوميديا') || x.genre.includes('رومانسي') || x.genre.includes('Comedy') || x.genre.includes('Romance')), 25);
    const comedyRomanceItems = comedyRomanceResult.sectionItems;
    remainingItems = comedyRomanceResult.remaining;
    
    // 6. الرعب والغموض (Horror & Mystery) 🆕
    let horrorMysteryResult = getSectionItems(remainingItems, (x) => 
        x.genre && (x.genre.includes('رعب') || x.genre.includes('غموض') || x.genre.includes('Horror') || x.genre.includes('Mystery')), 25);
    const horrorMysteryItems = horrorMysteryResult.sectionItems;
    remainingItems = horrorMysteryResult.remaining;

    // 7. أفلام ومسلسلات (القسم المتبقي - كل شيء)
    const moviesSeriesItems = remainingItems; // كل ما تبقى

    // تجميع الأقسام
    const sections = [
        { title: T.get('now_showing'), items: nowShowingItems },
        { title: T.get('top_rated'), items: topRatedItems },
        { title: T.get('action_adventure'), items: actionAdventureItems }, // 🆕 قسم جديد
        { title: T.get('comedy_romance'), items: comedyRomanceItems }, // 🆕 قسم جديد
        { title: 'رعب وغموض', items: horrorMysteryItems }, // 🆕 قسم جديد (ترجمة يدوية مؤقتة)
        { title: T.get('movies_series'), items: moviesSeriesItems }, // القسم المتبقي
    ].filter(s => s.items.length > 0); // إزالة الأقسام الفارغة


    const sectionsHTML = sections.map(s => `
        <div class="section">
            <h2>${s.title}</h2>
            <div class="card-scroll-container">
                ${s.items.map(c => cardHTML(c, 'card-horizontal')).join('')}
            </div>
        </div>
    `).join('');

    // 💡 استخدام getAnimeTitle للعناوين
    main.innerHTML = `
<div class="hero">
    <div class="banner" style="background-image: linear-gradient(90deg, rgba(7,7,10,0.75), rgba(11,17,28,0.12)), url('${featured.banner}')">
        <h1 style="font-size: 2.2em; color: white; text-shadow: 2px 2px 4px rgba(0,0,0,0.8);">${getAnimeTitle(featured)}</h1>
        <p class="mini">${featured.synopsis}</p>
        <div class="meta" style="color: #FFD700;">
            <span>⭐ ${featured.rating}</span>
            <span>${featured.genre.join(' • ')}</span>
            <span>${featured.year}</span>
        </div>
        <div class="actions" style="flex-wrap: wrap; justify: flex-start;">
            <button class="btn play-btn" onclick="checkAuthAndNavigate('#/episode/${featured.id}/1')">
                <i class="fas fa-play"></i> ${T.get('watch_now')}
            </button>
        </div>
    </div>
    </div>

${sectionsHTML}
`;
}

// دالة تفعيل / إلغاء تفعيل الـ overlay
window.toggleCardOverlay = function(cardElement, itemId, event) {
    if (event) event.stopPropagation();

    // 1. إخفاء كل الـ Overlays النشطة الأخرى
    document.querySelectorAll('.card.active').forEach(card => {
        if (card !== cardElement) {
            card.classList.remove('active');
        }
    });

    // 2. تبديل حالة الكارد الحالي
    const isActive = cardElement.classList.toggle('active');
};

// دالة cardHTML المُعدَّلة: تم حذف زر المفضلة (تعديل: استخدام T.get() و getAnimeTitle())
function cardHTML(item, className = 'card') {
    const displayTitle = getAnimeTitle(item); // 🛠️ التعديل هنا
    // ❌ تم حذف itemType
    // const itemType = item.type || ''; 

    return `
        <div class="${className}" onclick="toggleCardOverlay(this, '${item.id}', event)">
            ${item.quality === '4K' ? `<div class="badge">4K</div>` : ''}
            <img src="${item.poster}" alt="${displayTitle}" loading="lazy" />

            <div class="info">
                <div class="title">${displayTitle}</div>
                <div class="meta">${item.year} • ⭐ ${item.rating}</div>
            </div>

            <div class="hover">
                <div style="display:flex;justify-content:space-between;align-items:center">
                    <div style="font-weight:700; color:var(--primary-color)">${displayTitle}</div>
                    <div style="font-size:12px;color:var(--muted)">${item.genre[0] || ''}</div>
                </div>
                <div class="hover-synopsis">
                    ${(item.synopsis || 'لا يوجد ملخص قصير').slice(0, 100)}...
                </div>
                <div class="controls">
                    <button class="small-btn primary-fancy" onclick="event.stopPropagation(); navigateTo('#/movie/${item.id}')">
                        <i class="fas fa-info-circle"></i>
                        <span class="details-pill">${T.get('details')}</span>
                    </button>
                    </div>
            </div>
            </div>
    `;
}
/**
 * 🛠️ التعديل: إزالة العنوان الداخلي لـ <h2>${pageTitle}</h2>
 * @param {string} pageTitle
 * @param {Array<object>} items
 * @returns {string}
 */
function renderHorizontalLists(pageTitle, items) {
// 🔴 تم إزالة <h2>${pageTitle}</h2> لتفادي التكرار 🔴
let html = `<div class="section"><div class="filters"></div> 
<div class="horizontal-list-wrapper" id="listGrid">`;

if (items.length > 0) { const totalItems = items.length; const rows = Math.ceil(totalItems / 10); for (let i = 0; i < rows; i++) { const start = i * 10; const end = start + 10; const rowItems = items.slice(start, end); html += `<div class="card-scroll-container">` + rowItems.map(c => cardHTML(c, 'card-horizontal')).join('') + `</div>`; } } else { html += `<div class="mini">${T.get('no_anime_added')}</div>`; } html += `</div></div>`; return html;

}

// 🔴 دالة renderMoviePage المُعدّلة (استخدام T.get() و getAnimeTitle() وإزالة النوع) 🔴
function renderMoviePage(item) {
    const isWatched = window.isWatched(item.id);
    const watchlistButtonText = isWatched ? T.get('remove_wl') : T.get('add_to_watchlist');
    const watchlistButtonClass = isWatched ? 'remove-wl' : '';
    const displayTitle = getAnimeTitle(item); // 🛠️ التعديل هنا
    
    // ❌ تم إزالة استخدام T.get('series_status') و T.get('movie_status') هنا
    const statusText = item.type === 'series' ? T.get('series_status') : T.get('movie_status');


    return `
        <div class="movie-page-container">
            <div class="movie-page-header" style="background-image: linear-gradient(to top, rgba(17, 24, 39, 0.9), rgba(17, 24, 39, 0.4)), url('${item.banner}');">
                <div class="movie-header-content">
                    <img src="${item.poster}" alt="${displayTitle}" class="movie-poster-hero" />
                    <div class="movie-details">
                        <h1>${displayTitle}</h1>
                        <div class="meta-row">
                            <span class="meta-item">⭐ ${item.rating}</span>
                            <span class="meta-item">${item.year}</span>
                            <span class="meta-item quality-badge">${item.quality}</span>
                        </div>
                        <p class="synopsis">${item.synopsis}</p>
                        <div class="action-buttons" style="justify-content: center;">
                            <button class="btn play-btn" onclick="checkAuthAndNavigate('#/episode/${item.id}/1')">
                                <i class="fas fa-play"></i> ${T.get('watch_now')}
                            </button>
                            <button class="btn watchlist-btn-ep ${watchlistButtonClass}"
                                id="movie-watchlist-btn-${item.id}"
                                onclick="window.addToWatchlist('${item.id}')"
                                style="background:var(--accent-2); border-color:var(--accent-2)">
                                <i class="${isWatched ? 'fas fa-times-circle' : 'fas fa-list-ul'}"></i> ${watchlistButtonText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section info-section">
                <h2>${T.get('info_title')}</h2>
                <div class="info-grid">
                    <div class="info-card">
                        <h3>${T.get('type_title')}</h3>
                        <p>${item.genre.join(', ')}</p>
                    </div>
                    <div class="info-card">
                        <h3>${T.get('status_title')}</h3>
                        <p>${statusText}</p>
                    </div>
                    <div class="info-card">
                        <h3>${T.get('rating_title')}</h3>
                        <p>⭐ ${item.rating}</p>
                    </div>
                    <div class="info-card">
                        <h3>${T.get('quality_title')}</h3>
                        <p>${item.quality}</p>
                    </div>
                </div>
            </div>

            <style>
                .movie-page-container {
                    background: var(--background);
                    color: var(--text-color);
                    min-height: 100vh;
                }
                .movie-page-header {
                    position: relative;
                    width: 100%;
                    height: 500px;
                    background-size: cover;
                    background-position: center;
                    padding-top: 100px;
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    text-align: center;
                    color: white;
                    border-radius: 0 0 20px 20px;
                }
                .movie-header-content {
                    position: relative;
                    bottom: -80px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    padding: 0 20px;
                }
                .movie-poster-hero {
                    width: 200px;
                    height: 300px;
                    object-fit: cover;
                    border-radius: 15px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                    border: 3px solid var(--primary-color);
                }
                .movie-details h1 {
                    margin-top: 20px;
                    font-size: 2.5em;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.6);
                }
                .meta-row {
                    display: flex;
                    gap: 15px;
                    margin-top: 10px;
                    font-size: 1.1em;
                    font-weight: 500;
                }
                .quality-badge {
                    background-color: var(--primary-color);
                    padding: 2px 8px;
                    border-radius: 5px;
                    font-size: 0.9em;
                }
                .synopsis {
                    max-width: 800px;
                    margin: 20px auto;
                    font-size: 1.1em;
                    line-height: 1.6;
                    color: var(--muted);
                }
                .action-buttons {
                    display: flex;
                    gap: 15px;
                    margin-top: 20px;
                }
                .play-btn {
                    background-color: var(--primary-color);
                    border-color: var(--primary-color);
                    color: white;
                    padding: 12px 25px;
                    font-size: 1.1em;
                }
                .info-section, .related-section {
                    margin-top: 100px;
                    padding: 20px;
                }
                .info-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }
                .info-card {
                    background: var(--glass);
                    border-radius: 12px;
                    padding: 20px;
                    text-align: center;
                    border: 1px solid var(--glass-border);
                }
                .info-card h3 {
                    margin-top: 0;
                    color: var(--primary-color);
                }
            </style>
        </div>
    `;
}

// 🔴 دالة renderGamePage الجديدة 🔴
function renderGamePage() {
    const main = document.getElementById('appMain');
    
    // 💡 يُفترض أن تكون دالة renderPage() معرّفة في ملف game.js
    if (window.SpaceTravelerGame && window.SpaceTravelerGame.renderPage) {
        window.SpaceTravelerGame.renderPage();
    } else {
        // رسالة في حالة عدم توفر ملف game.js
        main.innerHTML = `
            <div class="section" style="text-align:center;padding:50px;">
                <h2 style="color:var(--primary-color);">خطأ في تحميل اللعبة 🚀</h2>
                <p>لم يتم العثور على ملف لعبة مسافر الفضاء (game.js). الرجاء التأكد من تحميله بشكل صحيح.</p>
                <button onclick="navigateTo('#/home')" class="cta" style="margin-top: 20px;">${T.get('back_to_home')}</button>
            </div>
        `;
    }
}


// دالة الـ Routing الرئيسية (المُدمجة) (تعديل: استخدام T.get() والبحث متعدد اللغات)
function render() {
    const main = document.getElementById('appMain');
    const hash = window.location.hash || '#/home';
    const route = hash.split('/');

    // إخفاء جميع الـ Overlays النشطة عند تغيير الصفحة
    document.querySelectorAll('.card.active').forEach(card => card.classList.remove('active'));

    if (animeData.length === 0) {
        main.innerHTML = `
            <div class="section" style="text-align:center;padding:50px;color:white;">
                <h2 style="color:var(--primary-color);">${T.get('error_title')}</h2>
                <p>${T.get('error_data_load') || 'الرجاء التأكد أن ملفات **animeList.js** و **animeList v2.js** تُعرّف المتغيرات على النطاق العام (Global Scope).'}</p>
            </div>`;
        return;
    }

    // تدمير مثيل Plyr عند الانتقال إلى صفحة أخرى
    if (!hash.startsWith('#/episode/') && plyrPlayerInstance) {
        plyrPlayerInstance.destroy();
        plyrPlayerInstance = null;
    }

    if (route[0] === '#/series' || route[0] === '#/home' || route[0] === '#/') {
        // العودة لـ renderHome
        if (route[0] === '#/series') {
            main.innerHTML = `<div class="section"><h2>${T.get('section_empty')}</h2><p>${T.get('section_moved')}</p></div>`;
        } else {
            renderHome();
        }
    } else if (hash.startsWith('#/movie/')) {
        const id = hash.split('/')[2];
        const item = animeData.find(x => x.id === id);
        if (item) main.innerHTML = renderMoviePage(item);
        else main.innerHTML = `<div class="section"><h2>${T.get('not_found')}</h2></div>`;
    } else if (hash.startsWith('#/episode/')) {
        const parts = hash.split('/');
        const id = parts[2];
        const epIndex = parseInt(parts[3]) - 1;
        const item = animeData.find(x => x.id === id);

        if (item && item.episodes && item.episodes[epIndex]) {
            initEpisodePage(item, epIndex);
        } else {
             main.innerHTML = `<div class="section"><h2>${T.get('episode_not_found')}</h2></div>`;
        }
    } else if (hash.startsWith('#/search')) {
        // 🌟 تطبيق normalizeText على استعلام البحث والقائمة 🌟
        const q = normalizeText(decodeURIComponent((hash.split('?q=')[1] || '')));
        // 🛠️ التعديل الرئيسي: البحث في جميع العناوين المترجمة والأنواع
        const filtered = animeData.filter(x => {
            // 1. البحث في العنوان الأصلي (للتوافق الرجعي)
            if (normalizeText(x.title).includes(q)) return true;

            // 2. البحث في الأنواع (Genre)
            if (normalizeText(x.genre.join(' ')).includes(q)) return true;

            // 3. البحث في جميع العناوين المترجمة (titles)
            if (x.titles) {
                // دمج جميع قيم العناوين المترجمة في سلسلة واحدة للبحث فيها
                const allTitles = Object.values(x.titles).join(' ');
                if (normalizeText(allTitles).includes(q)) return true;
            }

            return false;
        });
        // 💡 لا توجد مشكلة تكرار هنا لأن صفحة البحث لا تحتوي على عنوان مسبق.
        main.innerHTML = renderHorizontalLists(`${T.get('search_results_for')} "${q}"`, filtered);
    } else if (hash.startsWith('#/favorites')) {
        // ❌ تم إهمال هذا المسار بعد إلغاء الخاصية
        main.innerHTML = renderHorizontalLists('قائمة المفضلة 𝖿𝖺𝗏𝐨𝐫𝐢𝐭e𝐬 (معطلة)', []);
    } else if (hash.startsWith('#/watchlist')) {
        const ids = JSON.parse(localStorage.getItem('watchlist') || '[]');
        const watchlistItems = animeData.filter(x => ids.includes(x.id));

        if (watchlistItems.length > 0) {
            // 🔴 تم إصلاح مشكلة تكرار العنوان هنا:
            // 1. عرض العنوان يدوياً (<h2>)
            // 2. استدعاء renderHorizontalLists مع عنوان فارغ لتجنب تكرار الـ <h2> الداخلي
            main.innerHTML = `
                <div class="section" style="padding-top: 80px;">
                    <h2 style="color: var(--primary-color);">${T.get('watchlist_title')}</h2>
                    ${renderHorizontalLists('', watchlistItems)} 
                </div>
            `;
        } else {
            main.innerHTML = `
                <div class="section" style="padding-top: 80px; text-align: center;">
                    <h2 style="color: var(--primary-color);">${T.get('watchlist_title')}</h2>
                    <div style="color: var(--muted); padding: 20px; font-size: 1.2em;">
                        ${T.get('watchlist_empty')}
                    </div>
                </div>
            `;
        }
    } else if (hash.startsWith('#/game')) { // 🆕 مسار اللعبة الجديد
        renderGamePage();
    }
     else { // تم حذف else if لـ #/ai
        renderHome();
    }
    updateAuthUI();
}


/**
 * دالة مساعدة للتنقل مع تحريك بسيط
 */
window.navigateTo = function(hash) {
    if (window.location.hash === hash) {
        render();
        return;
    }
    window.location.hash = hash;
}

/**
 * دالة للتنقل مع إضافة فئة الحركة (Animation)
 */
window.navigateWithAnimation = function(hash) {
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
        settingsMenu.style.display = 'none';
    }
    const appMain = document.getElementById('appMain');
    appMain.classList.add('page-animate');

    setTimeout(() => {
        navigateTo(hash);
        appMain.classList.remove('page-animate');
    }, 100);
}


// ===============================================
// الدوال الإضافية (Auth, Modal, Search, etc.)
// ===============================================

/**
 * 🔴 الدالة المُعدَّلة: التحقق من المصادقة قبل الانتقال إلى المشاهدة 🔴
 * ⚠️ تم إزالة منطق التحقق بالكامل ⚠️
 */
window.checkAuthAndNavigate = function(hash) {
    // ❌ لا تحقق من المصادقة، انتقل مباشرة للمشاهدة
    navigateTo(hash);
}


/**
 * 🔴 الدالة المُعدَّلة: فتح مودال المصادقة 🔴
 * ⚠️ تم تعديلها لإظهار رسالة الإلغاء بدلاً من فتح المودال ⚠️
 */
function openModal(mode) {
    closeModal(); // إغلاق أي مودال مفتوح
    showMessage(`تم إلغاء خاصية تسجيل الدخول/إنشاء الحساب.`, 'info');
}

function closeModal() {
    // ⚠️ هذه الدالة قد تفشل لأننا لم نعرف modalBack في الكود أعلاه، ولكن سنفترض وجودها
    const modalBack = document.getElementById('modalBack');
    if (modalBack) {
        modalBack.style.display = 'none';
        modalBack.style.backgroundImage = 'none';
    }
}


/**
 * 🔴 الدالة المُعدَّلة (وهمية): تسجيل الدخول كضيف ❌ (تم حذف المنطق) 🔴
 */
function doGuestLogin() {
    showMessage('تم إلغاء خاصية الدخول كضيف بناءً على طلبك.', 'error');
}

/**
 * 🔴 الدالة الجديدة: تسجيل الخروج (الموحدة) 🔴
 */
function doLogout() {
    localStorage.removeItem('user');
    showMessage('تم إلغاء خاصية تسجيل الخروج بناءً على طلبك.', 'error');
    updateAuthUI();
    navigateTo('#/home');
}


/**
 * 🔴 الدالة المُعدَّلة (وهمية): تسجيل الدخول 🔴
 * ⚠️ تم تعديلها لإظهار رسالة الإلغاء ⚠️
 */
async function doLogin() {
    showMessage('تم إلغاء خاصية تسجيل الدخول بناءً على طلبك.', 'error');
}


/**
 * 🔴 الدالة المُعدَّلة (وهمية): إنشاء حساب 🔴
 * ⚠️ تم تعديلها لإظهار رسالة الإلغاء ⚠️
 */
async function doRegister() {
    showMessage('تم إلغاء خاصية إنشاء الحساب بناءً على طلبك.', 'error');
}

/**
 * 🔴 الدالة المُعدَّلة (وهمية): إعادة تعيين كلمة المرور 🔴
 * ⚠️ تم تعديلها لإظهار رسالة الإلغاء ⚠️
 */
async function doReset() {
    showMessage('تم إلغاء خاصية إعادة تعيين كلمة المرور بناءً على طلبك.', 'error');
}


/**
 * 🔴 الدالة المُعدَّلة: تحديث واجهة المصادقة 🔴
 * ⚠️ تم تعديلها لعرض قائمة المشاهدة والإعدادات فقط ⚠️
 */
function updateAuthUI() {
    // ❌ لم يعد هناك مستخدم مسجل دخول حقيقي
    // const u = JSON.parse(localStorage.getItem('user') || 'null');
    const u = null; // نعتبر دائمًا أن المستخدم غير مسجل دخول
    const loginBtn = document.getElementById('loginBtn');
    const regBtn = document.getElementById('registerBtn');
    if (!loginBtn || !regBtn) return; 

    // 🛠️ التعديل: عرض قائمة المشاهدة وزر الإعدادات/تسجيل الدخول الملغي
    loginBtn.textContent = T.get('watchlist_title');
    loginBtn.onclick = () => {
        // توجيه لصفحة قائمة المشاهدة
        navigateTo('#/watchlist');
    };
    
    // 🔴 التعديل: زر واحد للتسجيل (تم استبداله بزر الإعدادات/المينيو)
    // نستخدم زر regBtn لفتح قائمة الإعدادات أو لإظهار رسالة الإلغاء
    regBtn.textContent = T.get('login_title'); 
    regBtn.onclick = () => showMessage('تم إلغاء خاصية تسجيل الدخول.', 'info');


    // تحديث زر الـ Auth في المودال إذا كان مفتوحًا
    const menuContent = document.getElementById('languageMenuContent');
    if (menuContent) {
         menuContent.innerHTML = renderLanguageMenu();
    }
}


/* Search with autocomplete */
function initSearch() {
    const input = document.getElementById('searchInput');
    const suggestions = document.getElementById('searchSuggestions');
    const searchButton = document.getElementById('searchButton');

    // 🔴 التعديل هنا: تحديث Placeholder عند تغيير اللغة 🔴
    if (input) {
         input.placeholder = T.get('search_placeholder');
    }

    // 1. معالج حدث الإدخال (للتصحيح التلقائي)
    if (input && suggestions) {
        input.addEventListener('input', () => {
            // ✨ تطبيق normalizeText على مدخل المستخدم
            const q = normalizeText(input.value.trim());
            if (!q) {
                suggestions.style.display = 'none';
                return;
            }
            // ✨ تطبيق منطق البحث متعدد اللغات على بيانات الأنمي
            const matches = animeData.filter(x => {
                // 1. البحث في العنوان الأصلي (للتوافق الرجعي)
                if (normalizeText(x.title).includes(q)) return true;

                // 2. البحث في الأنواع (Genre)
                if (normalizeText(x.genre.join(' ')).includes(q)) return true;

                // 3. البحث في جميع العناوين المترجمة (titles)
                if (x.titles) {
                    // دمج جميع قيم العناوين المترجمة في سلسلة واحدة للبحث فيها
                    const allTitles = Object.values(x.titles).join(' ');
                    if (normalizeText(allTitles).includes(q)) return true;
                }

                return false;
            }).slice(0, 6);

            if (matches.length === 0) {
                // 🛠️ التعديل: استخدام T.get() لرسالة "لا توجد نتائج"
                suggestions.innerHTML = `<div class="mini">${T.get('no_results')}</div>`;
                suggestions.style.display = 'block';
                return;
            }
            // 🛠️ التعديل: استخدام getAnimeTitle في قائمة الاقتراحات
            suggestions.innerHTML = matches.map(m => `<div class="item" onclick="chooseSuggestion('${getAnimeTitle(m)}')">${getAnimeTitle(m)} • ${m.genre[0] || ''}</div>`).join('');
            suggestions.style.display = 'block';
        });

        // 2. معالج حدث الضغط على Enter
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                 e.preventDefault(); // منع الإرسال الافتراضي (إذا كان داخل نموذج)
                doSearch(input.value.trim());
                suggestions.style.display = 'none'; // إخفاء الاقتراحات بعد البحث
            }
        });
    }

    // 3. ربط زر البحث
    if (searchButton) {
        searchButton.addEventListener('click', (e) => {
            e.preventDefault();
            doSearch(input.value.trim());
            if(suggestions) suggestions.style.display = 'none'; // إخفاء الاقتراحات بعد البحث
        });
    }

    // 4. إغلاق الاقتراحات عند النقر خارج حقل البحث
    document.addEventListener('click', (e) => {
        if (suggestions && input && !input.contains(e.target) && !suggestions.contains(e.target)) {
            suggestions.style.display = 'none';
        }
    });
}

function chooseSuggestion(text) {
    document.getElementById('searchInput').value = text;
    document.getElementById('searchSuggestions').style.display = 'none';
    doSearch(text);
}

// دالة doSearch المُصححة لضمان التنقل
function doSearch(q) {
    if (!q) {
        showMessage('الرجاء إدخال كلمة للبحث.', 'info');
        return;
    }
    // التأكد من استخدام navigateTo للتنقل عبر الـ Hash
    navigateTo('#/search?q=' + encodeURIComponent(q));
}


// ===============================================
// التشغيل الأولي (Load Handlers)
// ===============================================

window.addEventListener('hashchange', render);

document.addEventListener('DOMContentLoaded', () => {
    // 🔴 تم نقل هذه الدوال لـ DOMContentLoaded من load 🔴
    initSearch();
    loadUserState();
    // ------------------------------------------------------------------------
    
    // 🔴 تهيئة Firebase - تم استبدالها بدالة وهمية 🔴
    initializeFirebase();

    // التهيئة الأولية للتطبيق (Routing)
    // تأخير بسيط لبدء الـ render للسماح بتحميل الـ DOM بالكامل
    setTimeout(render, 50);
});

window.addEventListener('load', () => {
    // إخفاء كل الـ Overlays النشطة عند النقر في أي مكان آخر
    document.addEventListener('click', hideAllCardOverlays);
});

// K.A.T: Fullscreen Logic for Android Support
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('fullscreenchange', exitHandler);
    document.addEventListener('webkitfullscreenchange', exitHandler);
    document.addEventListener('mozfullscreenchange', exitHandler);
    document.addEventListener('MSFullscreenChange', exitHandler);

    function exitHandler() {
        if (!document.fullscreenElement && !document.webkitIsFullScreen && !document.mozFullScreen && !document.msFullscreenElement) {
             // منطق فك قفل توجيه الشاشة عند الخروج من ملء الشاشة
            if (screen.orientation && screen.orientation.unlock) {
                screen.orientation.unlock();
            }
        }
    }
});

function loadUserState() {
    updateAuthUI();
}

// ===============================================
// CSS (تم تعديل الموقع واللون والزوايا لكل من مربعات الإدخال وزر تسجيل الدخول)
// ===============================================
const style = document.createElement("style");
style.textContent = `
/* 🌟 CSS الرسالة الجديدة: الموقع واللون 🌟 */
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap'); /* خط بسيط للشعار */

.custom-message {
    position: fixed;
    /* 5. تغيير الموقع إلى الأسفل */
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    /* 6. تغيير اللون إلى أسود وأبيض */
    background: #000;
    color: #fff;
    padding: 12px 20px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 500;
    box-shadow: 0 4px 15px rgba(0,0,0,0.7);
    opacity: 1;
    transition: opacity 0.5s ease;
    z-index: 9999;
    min-width: 250px;
    text-align: center;
}
.custom-message.center-message {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: var(--primary-color, #ff007f);
    padding: 25px 40px;
    border-radius: 15px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.5);
    font-family: 'Amiri', serif;
    font-weight: 700;
}
/* 6. تغيير لون النجاح إلى أسود (مزيج أبيض وأسود) */
.custom-message.success {
    background: #000;
    color: #fff;
}
/* 6. التأكد من أن لون الخطأ هو الأسود */
.custom-message.error {
    background: #000;
    color: #fff;
}
/* أسلوب الزر الأصفر لصفحة الفيلم - (تمت إضافته ليعمل في renderMoviePage) */
.yellow-btn {
    background-color: #FFD700;
    border-color: #FFD700;
    color: #000;
    padding: 12px 25px;
    font-size: 1.1em;
    border-radius: 8px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s;
    border: 1px solid transparent;
}
.yellow-btn:hover {
    background-color: #E8C100;
    border-color: #E8C100;
}
/* 🌟 CSS كروت الحلقات وصفحة المشغل (احترافية) 🌟 */
.episodes-section-container {
    padding: 20px;
}
.episodes-list-box {
    /* تم التأكد من استخدام خلفية داكنة (ليست رصاصية فاتحة) */
    background: var(--panel);
    border-radius: 12px;
    padding: 20px;
    margin-top: 20px;
    max-height: 400px;
    overflow-y: auto;
    border: 1px solid var(--glass-border);
}
.episode-item {
    background: var(--glass);
    padding: 15px;
    margin-bottom: 10px;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s, transform 0.2s;
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-decoration: none;
    color: var(--text-color);
}
.episode-item:hover {
    background-color: var(--primary-color-faded);
    transform: translateY(-2px);
}
.episode-item span:first-child {
    font-weight: bold;
    color: var(--primary-color);
}
.episode-item span:last-child {
    font-size: 0.9em;
    color: var(--muted);
}
.episodes-list-box::-webkit-scrollbar {
    width: 6px;
}
.episodes-list-box::-webkit-scrollbar-thumb {
    background: var(--primary-color);
    border-radius: 3px;
}
.episode-item.active {
    background-color: var(--primary-color) !important;
    color: white !important;
    transform: scale(1.02);
}
.episode-item.active span:first-child, .episode-item.active span:last-child {
    color: white !important;
}
/* 🔴 CSS زر قائمة المشاهدة المُستبدل 🔴 */
.watchlist-btn-ep {
    background: var(--accent-2); /* لون مختلف لتمييزه */
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.3s, transform 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    border: none;
}
.watchlist-btn-ep:hover {
    background: var(--primary-color);
    transform: scale(1.05);
}
.watchlist-btn-ep.remove-wl {
    background: #e63946; /* لون أحمر للإزالة */
}
.watchlist-btn-ep.remove-wl:hover {
    background: #d62f3f;
}
/* نهاية CSS زر قائمة المشاهدة */

.episode-grid-container {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 20px;
    padding: 20px;
    max-width: 1400px;
    margin: 0 auto;
}
@media (max-width: 1024px) {
    .episode-grid-container {
        grid-template-columns: 1fr;
    }
}
.player-column {
    padding-top: 30px;
}
.list-column {
    padding-top: 30px;
}
.player-wrapper {
    background: var(--panel);
    border-radius: 12px;
    padding: 8px;
    border: 1px solid var(--glass-border);
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}
.plyr--video {
    border-radius: 8px;
}
/* Fix: Ensure 16:9 aspect ratio for the video player */
.plyr__video-wrapper {
    /* Standard 16:9 aspect ratio for responsive video */
    position: relative !important;
    padding-bottom: 56.25% !important; /* 9 / 16 = 0.5625 */
    height: 0 !important;
    overflow: hidden !important;
}
.plyr__video-wrapper > * {
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
}
/* نهاية Fix الأبعاد */
/* ... (أكواد CSS سابقة) ... */

.player-actions {
    display: flex;
    /* 🛠️ التعديل: جعل محتوى flex في المنتصف */
    justify-content: center;
    align-items: center;
    margin-top: 15px;
    padding: 0 10px;
}

/* ... (أكواد CSS لاحقة) ... */

.back-to-movie-btn {
    background: var(--glass);
    color: var(--text-color);
    padding: 10px 15px;
    border-radius: 8px;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    border: 1px solid var(--glass-border);
}
.back-to-movie-btn:hover {
    background: var(--primary-color-faded);
    color: var(--primary-color);
}
/* نهاية CSS كروت الحلقات وصفحة المشغل */

/* ------------------------------------------- */
/* CSS الكارد الكلاسيكي + تأثير التمرير المطلوب */
.card {
    position: relative;
    width: 250px;
    height: 350px;
    background: var(--panel);
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.5);
    transition: transform 0.3s, box-shadow 0.3s;
    cursor: pointer;

    /* لمنع التمرير من تفعيل الكارد */
    margin: 0 !important;
}
.card-horizontal {
    width: 170px;
    height: 250px;
}
.card img {
    width: 100%;
    height: 100%; /* اجعل الصورة تغطي الكارد بالكامل */
    object-fit: cover;
    transition: transform 0.3s;
}
/* تطبيق الـ Scale عند الـ :hover والـ .active */
.card:hover img, .card.active img {
    transform: scale(1.05);
}

/* الإضافة الجديدة: Hover Overlay */
.card .info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 10px 15px;
    text-align: right;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.0));
    transition: transform 0.3s;
    color: white;
    z-index: 2;
}

.card .title {
    font-size: 1.1em;
    font-weight: bold;
    color: var(--primary-color);
    margin-bottom: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.card .meta {
    font-size: 0.8em;
    color: var(--muted);
}
.card-horizontal .info {
     /* تنسيق أصغر لتناسب الكارد الأفقي */
     padding: 8px;
}

/* تأثير التمرير (Hover) - معلومات شفافة وزر مزخرف */
.card .hover {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6); /* خلفية شفافة قليلاً */
    color: white;
    padding: 15px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end; /* وضع المحتوى في الأسفل */
    opacity: 0;
    transition: opacity 0.3s;
    z-index: 5;
}
/* تطبيق الإظهار عند الـ :hover والـ .active */
.card:hover .hover, .card.active .hover {
    opacity: 1; /* إظهار التأثير عند التمرير أو الضغط */
}
.card .hover-synopsis {
    font-size: 0.9em;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 10px;
    max-height: 80px;
    overflow: hidden;
    line-height: 1.4;
}
.card .controls {
    display: flex;
    gap: 8px;
    margin-top: 10px;
}
.small-btn.primary-fancy {
    flex: 1;
    background: linear-gradient(45deg, var(--primary-color), var(--accent-2));
    border: none;
    color: white;
    padding: 8px 15px;
    border-radius: 6px;
    font-weight: bold;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px; /* مسافة بين الأيقونة والكلمة */
}
.small-btn.primary-fancy:hover {
    opacity: 0.9;
    transform: translateY(-1px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.4);
}
/* تنسيق مربع كلمة Details */
.details-pill {
    background-color: rgba(0, 0, 0, 0.6); /* خلفية سوداء شفافة قليلاً */
    color: white; /* لون النص الأبيض */
    padding: 3px 8px; /* مسافة داخلية صغيرة */
    border-radius: 4px; /* حواف مستديرة */
    font-weight: 500;
    font-size: 1.1em; /* حجم أكبر قليلاً ليبرز الخط المزخرف */
    font-family: 'Amiri', serif; /* التأكد من استخدام خط يدعم الزخرفة */
}
/* نهاية CSS الكارد */

/* ------------------------------------------- */
/* 🌟 CSS جديد: مودال قائمة الإعدادات واللغات 🌟 */
.menu-modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7); /* خلفية داكنة */
    backdrop-filter: blur(8px); /* تأثير الـ Blur */
    display: none; /* يتم إظهاره بالـ JS */
    justify-content: center;
    align-items: center;
    z-index: 9990; /* تحت الرسائل وفوق كل شيء آخر */
    animation: fadeIn 0.3s ease-out;
}
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.menu-modal-content {
    background: var(--panel, #1f2937);
    border-radius: 20px;
    padding: 30px;
    width: 90%;
    max-width: 500px;
    /* 🔑 الحل 1: المودال لديه أقصى ارتفاع وتمرير عمودي */
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.9);
    position: relative;
    transform: scale(1);
    animation: zoomIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    border: 1px solid var(--glass-border);
}
@keyframes zoomIn {
    from { transform: scale(0.9); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.menu-modal-back-btn {
    position: absolute;
    top: 15px;
    right: 15px;
    background: var(--glass);
    border: 1px solid var(--glass-border);
    color: var(--text-color);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 1.2em;
    cursor: pointer;
    transition: background 0.2s;
    z-index: 10;
}
.menu-modal-back-btn:hover {
    background: var(--primary-color);
    color: white;
}

/* تنسيقات قائمة اللغات داخل المودال */
.language-list-container {
    padding-top: 10px;
}
.settings-option-btn.watchlist-menu-btn, .settings-option-btn.auth-menu-btn, .settings-option-btn.game-menu-btn { /* 🆕 إضافة زر اللعبة */
    width: 100%;
    background: var(--glass);
    color: var(--text-color);
    padding: 12px;
    margin-bottom: 10px;
    border-radius: 10px;
    border: 1px solid var(--glass-border);
    font-size: 1.1em;
    cursor: pointer;
    transition: background 0.2s;
    display: flex;
    align-items: center;
    gap: 10px;
    justify-content: center;
}
.settings-option-btn.watchlist-menu-btn:hover, .settings-option-btn.auth-menu-btn:hover, .settings-option-btn.game-menu-btn:hover { /* 🆕 إضافة زر اللعبة */
    background: var(--primary-color-faded);
    color: var(--primary-color);
}
.languages-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 15px;
    /* 🔑 الحل 2: إضافة ارتفاع أقصى وتمرير لعنصر قائمة اللغات نفسه */
    max-height: 400px;
    overflow-y: auto;
    padding-right: 5px; /* لإضافة مسافة من شريط التمرير */
}

/* 💡 تنسيق شريط التمرير لقائمة اللغات */
.languages-list::-webkit-scrollbar {
    width: 6px;
}
.languages-list::-webkit-scrollbar-thumb {
    background: var(--primary-color);
    border-radius: 3px;
}
/* نهاية تنسيق شريط التمرير */

.lang-item {
    padding: 12px;
    border-radius: 8px;
    cursor: pointer;
    background: var(--glass-dark);
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: background 0.2s;
    border: 1px solid transparent;
}
.lang-item:hover {
    background: var(--primary-color-faded);
}
.lang-item.active-lang {
    border: 1px solid var(--primary-color);
    background: var(--primary-color-faded-dark);
}
.lang-native {
    font-weight: bold;
    color: var(--primary-color);
}
.lang-item.active-lang .lang-native {
    color: var(--primary-color);
}
.lang-name {
    font-size: 0.9em;
    color: var(--muted);
}
/* ------------------------------------------- */

/* 💡 إخفاء قائمة الإعدادات القديمة التي لن تُستخدم للمنيو */
#settingsMenu {
    display: none !important;
}

/* 🛠️ تعديل زر الإعدادات ليصبح أيقونة المنيو */
#settingsBtn {
    /* التأكد من أن الزر مناسب للأيقونة */
    width: 40px;
    height: 40px;
    padding: 0;
    font-size: 1.2em;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
}

/* ------------------------------------------- */
/* 🌟 CSS مودال المصادقة المُعدّل (Auth Modal) - الأسطوري 🌟 */
.modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* 🆕 خلفية صورة للمودال */
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    /* 🆕 طبقة سوداء شفافة فوق الصورة */
    background-color: rgba(0, 0, 0, 0.7); 
    backdrop-filter: blur(5px);
    display: none;
    justify-content: center;
    align-items: flex-start; 
    padding-top: 5vh; 
    overflow-y: auto; 
    z-index: 9995;
    transition: background-image 0.5s ease;
}


.modal-content {
    /* 🛠️ التصميم الشفاف (Glassmorphism) */
    background: rgba(18, 18, 18, 0.4); /* خلفية داكنة شبه شفافة */
    backdrop-filter: blur(10px); /* 🌟 تأثير التعتيم (Blur) على المحتوى 🌟 */
    -webkit-backdrop-filter: blur(10px);
    border-radius: 20px;
    width: 90%;
    max-width: 450px; 
    /* 🔴 توهج أسطوري 🔴 */
    box-shadow: 0 0 40px rgba(var(--primary-color-rgb), 0.3), 0 5px 20px rgba(0, 0, 0, 0.5); 
    position: relative;
    padding: 0;
    overflow: hidden;
    border: 1px solid rgba(var(--primary-color-rgb), 0.5); /* حد متوهج قليلاً */
    animation: authZoomIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    margin: 20px 0; 
}
@keyframes authZoomIn {
    from { transform: scale(0.8); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.auth-modal-header {
    /* 🛠️ التعديل: خلفية متدرجة احترافية شفافة قليلاً */
    background: rgba(var(--primary-color-rgb), 0.1); 
    padding: 30px 20px 20px;
    text-align: center;
    border-bottom: 1px solid rgba(var(--primary-color-rgb), 0.2);
}

/* 🔴 تنسيق الشعار البسيط الجديد (ANI SNOW) 🔴 */
.auth-logo-title-simple {
    font-family: 'Roboto', sans-serif; 
    font-size: 2.5em;
    font-weight: 900;
    color: var(--primary-color);
    margin-bottom: 10px;
    text-shadow: 1px 1px 5px rgba(var(--primary-color-rgb), 0.5);
    letter-spacing: 2px;
}

.auth-modal-header h2 {
    margin: 0;
    font-size: 2em; /* حجم أكبر للعنوان */
    color: white;
}
.auth-message {
    font-size: 1em;
    color: var(--muted);
    margin-top: 10px;
}

.auth-modal-body {
    padding: 30px 40px; /* زيادة المسافة الداخلية */
}

.auth-fields {
    display: flex;
    flex-direction: column;
    gap: 15px; 
    margin-bottom: 20px;
}
.auth-label {
    font-size: 0.9em;
    color: var(--primary-color); /* 🛠️ لون رئيسي للتسمية */
    font-weight: 500;
    margin-bottom: -5px;
    text-align: right; /* محاذاة لليمين */
}

/* 🛠️ CSS مربعات الإدخال الجديدة (مربعات زجاجية داكنة) */
.auth-input {
    width: 100%;
    padding: 14px 20px; /* زيادة الحجم */
    border-radius: 10px; /* حواف منحنية بشكل معتدل */
    /* 🛠️ تصميم زجاجي داكن جديد */
    border: 1px solid rgba(var(--primary-color-rgb), 0.5);
    background: rgba(0, 0, 0, 0.3); /* أكثر شفافية */
    color: #fff;
    font-size: 1.1em;
    transition: all 0.3s;
    text-align: right; /* محاذاة لليمين */
}
.auth-input:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 10px rgba(var(--primary-color-rgb), 0.8);
    background: rgba(0, 0, 0, 0.6);
    outline: none;
}
.auth-input::placeholder {
    color: #888;
}

.auth-actions {
    display: flex;
    flex-direction: column;
    gap: 15px; /* زيادة المسافة بين الأزرار */
    margin-top: 20px;
}


/* 🛠️ CSS زر تسجيل الدخول الجديد (أسطوري - متوهج) */
.auth-primary-btn {
    width: 100%;
    background: var(--primary-color);
    color: #fff;
    border: none;
    padding: 15px;
    border-radius: 10px;
    font-weight: bold;
    cursor: pointer;
    font-size: 1.1em;
    transition: all 0.3s;
    /* 🔴 تأثير التوهج 🔴 */
    box-shadow: 0 0 15px rgba(var(--primary-color-rgb), 0.5);
}
.auth-primary-btn:hover {
    filter: brightness(1.2);
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(var(--primary-color-rgb), 0.8);
}


.auth-cancel-btn {
    width: 100%; 
    background: transparent;
    border: 1px solid #555;
    color: var(--muted);
    padding: 12px;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
}
.auth-cancel-btn:hover {
    border-color: #888;
    color: white;
}


/* 🔴 CSS لرابط نسيت كلمة المرور الجديد 🔴 */
.auth-link-switch-forgot {
    color: var(--primary-color);
    font-weight: 500;
    text-decoration: none;
    font-size: 0.9em;
    opacity: 0.8;
    transition: opacity 0.2s;
}
.auth-link-switch-forgot:hover {
    opacity: 1;
    text-decoration: underline;
}
/* ------------------------------- */


.auth-modal-footer {
    text-align: center;
    padding: 15px 20px;
    background: rgba(0, 0, 0, 0.3); /* خلفية أغمق للفوتر */
    border-top: 1px solid rgba(var(--primary-color-rgb), 0.1);
    font-size: 0.9em;
    color: var(--muted);
}
.auth-link-switch {
    color: var(--primary-color);
    font-weight: bold;
    text-decoration: none;
    transition: opacity 0.2s;
}
.auth-link-switch:hover {
    opacity: 0.8;
}
/* 🆕 زر الإغلاق داخل المودال الجديد */
.close-auth-modal-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(var(--primary-color-rgb), 0.5);
    color: white;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    font-size: 1em;
    cursor: pointer;
    transition: background 0.2s;
}
.close-auth-modal-btn:hover {
    background: var(--primary-color);
    color: white;
}

`;
document.head.appendChild(style);
