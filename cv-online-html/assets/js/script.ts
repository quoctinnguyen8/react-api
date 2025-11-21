
const mainEle = document.getElementById('main')
const navItems = document.querySelectorAll('.nav-item .nav-item-text')
const btnShowMore = document.querySelector('.show-more')

window.onload = async () => {
    // Giữ lại tab trước đó khi nhấn F5
    let defaultTab = 'personal-info'
    if (location.hash.length > 1) {
        defaultTab = location.hash.replace('#', '')
    }
    // tô màu lại tab khi F5
    const currentTab = document.querySelector(`.nav-item-text[href='#${defaultTab}']`);
    if (currentTab) {
        currentTab.classList.add('active')
    }
    await loadTab(defaultTab)
}
// sự kiện khi click vào từng item của menu
navItems.forEach((navItem) => {
    (navItem as HTMLElement).onclick = async function() {
        const href = navItem.getAttribute('href')?.replace('#', '')

        if (href) {
            // xóa tất cả .active đã có
            navItems.forEach((nav) => {
                nav.classList.remove('active')
            });
            
            // add vào menu hiện tại
            navItem.classList.add('active');
            await loadTab(href || '')
        } else {
            // nút xem thêm
            btnShowMore?.classList.toggle('active')
        }
    }
});

const tabData = {
    'personal-info': '',
    'project': '',
    'skills': ''
}

async function loadTab(tabId: string) {
    if (!tabId) return;
    if (!tabData[tabId]) {
        const req = await fetch(`/tabs/${tabId}.html`)
        tabData[tabId] = await req.text()
    }
    
    if (mainEle) {
        mainEle.innerHTML = tabData[tabId]
    }
}