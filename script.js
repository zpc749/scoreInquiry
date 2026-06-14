document.addEventListener('DOMContentLoaded', function() {
    const queryCard = document.getElementById('queryCard');
    const resultCard = document.getElementById('resultCard');
    const queryBtn = document.getElementById('queryBtn');
    const backBtn = document.getElementById('backBtn');
    const idCardInput = document.getElementById('idCard');
    const examTypeSelect = document.getElementById('examType');
    const nameInput = document.getElementById('nameInput');
    
    queryBtn.addEventListener('click', function() {
        const name = nameInput.value.trim();
        const idCard = idCardInput.value.trim();
        
        if (!name) {
            alert('请输入姓名');
            return;
        }
        
        if (!idCard) {
            alert('请输入身份证号码');
            return;
        }
        
        if (idCard.length !== 18) {
            alert('请输入有效的18位身份证号码');
            return;
        }
        
        const examType = examTypeSelect.value;
        const examTypeName = examType === 'cet4' ? '四级 (CET-4)' : '六级 (CET-6)';
        
        const scores = generateScores();
        
        document.getElementById('name').textContent = name;
        document.getElementById('idCardResult').textContent = maskIdCard(idCard);
        document.getElementById('examTypeResult').textContent = examTypeName;
        document.querySelector('.score-value').textContent = scores.total;
        document.querySelectorAll('.detail-value')[0].textContent = scores.listening;
        document.querySelectorAll('.detail-value')[1].textContent = scores.reading;
        document.querySelectorAll('.detail-value')[2].textContent = scores.writing;
        document.querySelectorAll('.detail-value')[3].textContent = scores.translation;
        
        queryCard.style.display = 'none';
        resultCard.style.display = 'block';
    });
    
    backBtn.addEventListener('click', function() {
        resultCard.style.display = 'none';
        queryCard.style.display = 'block';
        nameInput.value = '';
        idCardInput.value = '';
    });
    
    idCardInput.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/[^\dXx]/g, '').toUpperCase();
    });
    
    function maskIdCard(idCard) {
        if (idCard.length <= 6) return idCard;
        return idCard.slice(0, 6) + '**********' + idCard.slice(-4);
    }
    
    function generateScores() {
        const total = 424;
        const listeningMin = 100, listeningMax = 240;
        const readingMin = 100, readingMax = 240;
        const writingMin = 60, writingMax = 100;
        const translationMin = 60, translationMax = 100;
        
        let listening, reading, writing, translation;
        
        let attempts = 0;
        const maxAttempts = 1000;
        
        while (attempts < maxAttempts) {
            listening = Math.floor(Math.random() * (listeningMax - listeningMin + 1)) + listeningMin;
            reading = Math.floor(Math.random() * (readingMax - readingMin + 1)) + readingMin;
            
            const remaining = total - listening - reading;
            const minRemaining = writingMin + translationMin;
            const maxRemaining = writingMax + translationMax;
            
            if (remaining >= minRemaining && remaining <= maxRemaining) {
                const writingRange = Math.min(writingMax, remaining - translationMin);
                writing = Math.floor(Math.random() * (writingRange - writingMin + 1)) + writingMin;
                translation = remaining - writing;
                
                if (translation >= translationMin && translation <= translationMax) {
                    break;
                }
            }
            attempts++;
        }
        
        if (attempts >= maxAttempts) {
            listening = 142;
            reading = 150;
            writing = 66;
            translation = 66;
        }
        
        return {
            total: total,
            listening: listening,
            reading: reading,
            writing: writing,
            translation: translation
        };
    }
});