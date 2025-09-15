// DOM元素
const urlInput = document.getElementById('urlInput');
const generateBtn = document.getElementById('generateBtn');
const resultSection = document.getElementById('resultSection');
const qrcodeCanvas = document.getElementById('qrcode');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');
const originalUrl = document.getElementById('originalUrl');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// 当前生成的URL
let currentUrl = '';

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 绑定事件监听器
    generateBtn.addEventListener('click', generateQRCode);
    downloadBtn.addEventListener('click', downloadQRCode);
    copyBtn.addEventListener('click', copyUrl);
    
    // 支持回车键生成
    urlInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateQRCode();
        }
    });
    
    // 实时验证URL格式
    urlInput.addEventListener('input', function() {
        validateUrl();
    });
});

// 验证URL格式
function validateUrl() {
    const raw = urlInput.value.trim();
    const normalized = normalizeUrl(raw);
    const isValid = isValidUrl(normalized);
    
    if (url && !isValid) {
        urlInput.setCustomValidity('请输入有效的URL地址');
    } else {
        urlInput.setCustomValidity('');
    }
}

// 检查URL是否有效
function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

// 规范化URL：若缺少协议则自动补全为 https://
function normalizeUrl(input) {
    if (!input) return '';
    const trimmed = input.trim();
    // 已包含协议（例如 mailto:, http:, https: 等）
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
        return trimmed;
    }
    // 协议相对URL（以 // 开头）
    if (/^\/\//.test(trimmed)) {
        return `https:${trimmed}`;
    }
    // 普通域名或路径，默认补全为 https://
    return `https://${trimmed}`;
}

// 生成二维码
async function generateQRCode() {
    const rawInput = urlInput.value.trim();
    const url = normalizeUrl(rawInput);
    
    // 验证输入
    if (!rawInput) {
        showError('请输入URL地址');
        return;
    }
    
    if (!isValidUrl(url)) {
        showError('请输入有效的URL地址');
        return;
    }
    
    // 检查QRCode库是否加载
    if (typeof qrcode === 'undefined' && typeof QRCode === 'undefined') {
        showError('二维码生成库未加载，请刷新页面重试');
        return;
    }
    
    try {
        // 显示加载状态
        generateBtn.disabled = true;
        generateBtn.textContent = '生成中...';
        generateBtn.classList.add('loading');
        
        // 隐藏之前的结果和错误
        hideError();
        resultSection.style.display = 'none';
        
        // 生成二维码
        if (typeof QRCode !== 'undefined') {
            // 使用QRCode.js库
            await QRCode.toCanvas(qrcodeCanvas, url, {
                width: 300,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'M'
            });
        } else if (typeof qrcode !== 'undefined') {
            // 使用qrcode-generator库
            const qr = qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            
            // 清空canvas
            const ctx = qrcodeCanvas.getContext('2d');
            ctx.clearRect(0, 0, qrcodeCanvas.width, qrcodeCanvas.height);
            
            // 设置canvas尺寸
            const cellSize = 10;
            const size = qr.getModuleCount() * cellSize;
            qrcodeCanvas.width = size;
            qrcodeCanvas.height = size;
            
            // 绘制二维码
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, size, size);
            
            ctx.fillStyle = '#000000';
            for (let row = 0; row < qr.getModuleCount(); row++) {
                for (let col = 0; col < qr.getModuleCount(); col++) {
                    if (qr.isDark(row, col)) {
                        ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
                    }
                }
            }
        }
        
        // 保存当前URL
        currentUrl = url;
        originalUrl.textContent = url;
        // 将输入框更新为规范化后的URL，便于复制
        urlInput.value = url;
        
        // 显示结果
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
        
        // 显示成功消息
        showSuccess('二维码生成成功！');
        
    } catch (error) {
        console.error('生成二维码失败:', error);
        let errorMessage = '生成二维码失败，请检查URL是否有效';
        
        if (error.message) {
            if (error.message.includes('Invalid URL')) {
                errorMessage = 'URL格式无效，请检查输入';
            } else if (error.message.includes('network')) {
                errorMessage = '网络连接问题，请检查网络后重试';
            }
        }
        
        showError(errorMessage);
    } finally {
        // 恢复按钮状态
        generateBtn.disabled = false;
        generateBtn.textContent = '生成二维码';
        generateBtn.classList.remove('loading');
    }
}

// 下载二维码
function downloadQRCode() {
    if (!currentUrl) {
        showError('请先生成二维码');
        return;
    }
    
    try {
        // 创建下载链接
        const link = document.createElement('a');
        link.download = `qrcode-${getDomainFromUrl(currentUrl)}.png`;
        link.href = qrcodeCanvas.toDataURL();
        
        // 触发下载
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showSuccess('二维码下载成功！');
    } catch (error) {
        console.error('下载失败:', error);
        showError('下载失败，请重试');
    }
}

// 复制URL到剪贴板
async function copyUrl() {
    if (!currentUrl) {
        showError('请先生成二维码');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(currentUrl);
        showSuccess('URL已复制到剪贴板！');
    } catch (error) {
        console.error('复制失败:', error);
        // 降级方案：使用传统方法
        fallbackCopyTextToClipboard(currentUrl);
    }
}

// 降级复制方案
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showSuccess('URL已复制到剪贴板！');
        } else {
            showError('复制失败，请手动复制');
        }
    } catch (err) {
        console.error('降级复制失败:', err);
        showError('复制失败，请手动复制');
    }
    
    document.body.removeChild(textArea);
}

// 从URL中提取域名
function getDomainFromUrl(url) {
    try {
        const urlObj = new URL(url);
        return urlObj.hostname.replace(/[^a-zA-Z0-9]/g, '-');
    } catch (error) {
        return 'qrcode';
    }
}

// 显示错误消息
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
    errorMessage.scrollIntoView({ behavior: 'smooth' });
    
    // 3秒后自动隐藏
    setTimeout(() => {
        hideError();
    }, 5000);
}

// 隐藏错误消息
function hideError() {
    errorMessage.style.display = 'none';
}

// 显示成功消息
function showSuccess(message) {
    // 移除之前的成功消息
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }
    
    // 创建成功消息
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <span class="success-icon">✅</span>
        <span>${message}</span>
    `;
    
    // 插入到结果区域
    resultSection.appendChild(successDiv);
    
    // 3秒后自动隐藏
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 3000);
}

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 添加一些示例URL的快速输入功能
const exampleUrls = [
    'https://www.google.com',
    'https://github.com',
    'https://www.baidu.com',
    'https://www.zhihu.com'
];

// 可以添加一个示例按钮功能（可选）
function addExampleUrl(url) {
    urlInput.value = url;
    validateUrl();
    generateQRCode();
}

// 页面加载完成后的额外初始化
window.addEventListener('load', function() {
    // 如果URL输入框为空，可以添加一些提示
    if (!urlInput.value) {
        urlInput.placeholder = '例如：https://www.example.com';
    }
    
    // 添加键盘快捷键支持
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter 快速生成
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            generateQRCode();
        }
    });
});
