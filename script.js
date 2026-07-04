// Global State & Core Persistence System untuk Post IG
let posts = JSON.parse(localStorage.getItem('faisdobleng_igposts')) || [];
let uploadedBase64Image = "";

document.addEventListener("DOMContentLoaded", () => {
    renderPosts();
});

// Mobile Responsive Navbar Controller
function toggleMenu() {
    const menu = document.getElementById('instructions-menu');
    if (menu) menu.classList.toggle('active');
}

// Image Conversion to String Handler (Base64 Binary Stream DataURL)
const imgInput = document.getElementById('post-image');
if(imgInput) {
    imgInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                uploadedBase64Image = event.target.result;
                document.getElementById('image-preview').src = uploadedBase64Image;
                document.getElementById('image-preview-container').style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Fungsi Submit dan Simpan Data
function savePost(e) {
    e.preventDefault();
    
    const pName = document.getElementById('post-username').value.trim();
    const pCaption = document.getElementById('post-caption').value.trim();
    const pLikes = document.getElementById('post-likes').value;
    const pComments = document.getElementById('post-comments').value;
    const pShares = document.getElementById('post-shares').value;

    const newPost = {
        id: 'IG-' + new Date().getTime(),
        username: pName,
        caption: pCaption,
        likes: pLikes,
        comments: pComments,
        shares: pShares,
        image: uploadedBase64Image || 'https://via.placeholder.com/400'
    };

    posts.unshift(newPost);
    localStorage.setItem('faisdobleng_igposts', JSON.stringify(posts));

    // Reset Form
    document.getElementById('upload-form').reset();
    uploadedBase64Image = "";
    document.getElementById('image-preview-container').style.display = 'none';

    renderPosts();
    alert("Postingan berhasil dibuat!");
}

// Dynamic Content Renderer
function renderPosts() {
    const listContainer = document.getElementById('post-list');
    if (!listContainer) return;
    listContainer.innerHTML = "";

    if (posts.length === 0) {
        listContainer.innerHTML = `<p style="text-align:center; color:#888; padding:40px 0;">Belum ada postingan. Silakan buat di atas.</p>`;
        return;
    }

    posts.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'ig-card';
        
        // Memisahkan area yang akan di-capture (area visual IG) dengan area tombol kontrol
        card.innerHTML = `
            <div id="capture-${p.id}" class="capture-area">
                <div class="ig-header">
                    <i class="fas fa-user-circle"></i> 
                    <strong>${p.username}</strong>
                    <i class="fas fa-check-circle verified-badge"></i>
                </div>
                
                <img src="${p.image}" alt="Foto Postingan" class="post-img">
                
                <div class="ig-body">
                    <div class="ig-actions">
                        <i class="far fa-heart"></i>
                        <i class="far fa-comment"></i>
                        <i class="far fa-paper-plane"></i>
                    </div>
                    
                    <div class="ig-likes">
                        <strong>${parseInt(p.likes).toLocaleString('id-ID')} suka</strong>
                    </div>
                    
                    <div class="ig-caption">
                        <strong>${p.username}</strong> <i class="fas fa-check-circle verified-badge" style="margin-right: 5px;"></i> ${p.caption}
                    </div>
                    
                    <div class="ig-comments">
                        Lihat semua ${parseInt(p.comments).toLocaleString('id-ID')} komentar
                    </div>
                    
                    <div class="ig-shares">
                        <i class="fas fa-retweet"></i> ${parseInt(p.shares).toLocaleString('id-ID')} kali dibagikan
                    </div>
                </div>
            </div>
            
            <div class="action-buttons">
                <button class="download-btn" onclick="downloadPost('${p.id}')">
                    <i class="fas fa-download"></i> Download
                </button>
                <button class="delete-btn" onclick="deletePost('${p.id}')">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </div>
        `;
        listContainer.appendChild(card);
    });
}

// Engine Ekspor Gambar menggunakan html2canvas
function downloadPost(id) {
    const captureElement = document.getElementById(`capture-${id}`);
    
    // Ubah text tombol sedikit saat proses load biar ada feedback
    const btn = event.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Proses...';
    
    html2canvas(captureElement, {
        scale: 2, // Biar hasil gambarnya HD
        useCORS: true, 
        backgroundColor: "#ffffff"
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `Post_IG_${id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        // Kembalikan text tombol
        btn.innerHTML = originalText;
    }).catch(err => {
        alert("Gagal mendownload gambar.");
        btn.innerHTML = originalText;
    });
}

// Logika Hapus Permanen
function deletePost(id) {
    if (confirm("Hapus postingan ini?")) {
        posts = posts.filter(p => p.id != id);
        localStorage.setItem('faisdobleng_igposts', JSON.stringify(posts));
        renderPosts();
    }
}
