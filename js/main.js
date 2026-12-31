'use strict';
import './jquery-3.3.1.min.js';
import {
	isCurPage,
	scrollToTop,
} from './utils.js';

// Init before
$('body').append(`<div id="nav-btn" onclick="location.href = './index.html'">IDX ←</div>`);
$('body').append(`<div id="top-btn" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })">TOP ↑</div>`);

// 悬停缩略横线展开目录，固定状态跨页面保留
// div.table-oof-contents
// 		div.header-table-of-contents
// 		    h2
// 				pin-table-of-contents
//    div.text-table-of-contents
const tocTitle = document.querySelector('#table-of-contents > h2');
if (tocTitle) {
	const toc = tocTitle.parentElement;
	const preview = document.createElement('div');
	preview.id = 'toc-preview';
	preview.setAttribute('aria-hidden', 'true');
	for (const link of toc.querySelectorAll('li > a')) {
		const line = document.createElement('span');
		const depth = $(link).parentsUntil(toc, 'ul').length;
		line.style.width = Math.max(12, 60 - depth * 12) + 'px';
		preview.append(line);
	}
	toc.before(preview);

	const pin = document.createElement('button');
	pin.id = 'pin-table-of-contents';
	pin.type = 'button';
	pin.title = '固定目录';
	tocTitle.append(pin);

	let pinned = localStorage.getItem('isPin') === 'true';
	pin.ariaPressed = String(pinned);
	pin.addEventListener('click', () => {
		pinned = !pinned;
		pin.ariaPressed = String(pinned);
		if (pinned) localStorage.setItem('isPin', 'true');
		else localStorage.removeItem('isPin');
	});
}

// 正文图片放大，保留链接图片原有的跳转行为
for (const img of document.querySelectorAll('#content img:not(a img, button img)')) {
	img.tabIndex = 0;
	img.setAttribute('role', 'button');
	img.setAttribute('aria-label', '放大图片 ' + img.alt);
	img.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			img.click();
		}
	});
	img.addEventListener('click', () => {
		if (!img.naturalWidth) return;
		const dialog = document.createElement('dialog');
		dialog.id = 'image-preview';
		dialog.setAttribute('aria-label', img.alt || '图片预览');
		const preview = new Image();
		preview.src = img.currentSrc;
		preview.alt = img.alt;
		preview.width = img.clientWidth * 2;
		dialog.append(preview);
		document.body.append(dialog);
		dialog.addEventListener('click', () => dialog.close());
		dialog.addEventListener('close', () => dialog.remove());
		dialog.showModal();
	});
}

// Calculate the scroll top distance.
$(window).scroll(() => scrollToTop($('#top-btn')[0]));

// CODELINE
window.onload = () => {
	const src_container = document.getElementsByClassName('org-src-container');

	var src = document.getElementsByClassName('src-haoran');   // 肯定没有这个语言
	var src_go = document.getElementsByClassName('src-go');
	var src_c = document.getElementsByClassName('src-C');
	var src_cpp = document.getElementsByClassName('src-C++');
	var src_py = document.getElementsByClassName('src-python');

	src = Array.from(src);   // 变成数组处理
	src_go = Array.from(src_go);
	src_c = Array.from(src_c);
	src_cpp = Array.from(src_cpp);
	src_py = Array.from(src_py);

	src = src.concat(src_go);   // 给这些语言添加 codeline
	src = src.concat(src_c);
	src = src.concat(src_cpp);
	src = src.concat(src_py);

	for (let i=0, len=src.length|0; i<len; i=i+1|0) {
		let lines = src[i].innerHTML.split('\n').length - 1;
		let div = document.createElement('div');
		div.setAttribute('class', 'code-line');
		let ul = document.createElement('ul');
		src_container[i].insertBefore(div, src[i]);
		div.appendChild(ul);

		for (let n = 1; n <= lines; n ++ ) {
			let newLine = document.createElement('li');
			let number = document.createTextNode(n);

			newLine.appendChild(number);
			ul.appendChild(newLine);
		}
	}
}

// Idea Page
// ---------------------------------
if (isCurPage('231006-Ideas')) {
	// outline-1 $('.title')
	// outline-2 *
	// outline-3 **
	$('.outline-2').each(function () {
		$(this).addClass('js-card');
		$(this).addClass('js-title');
	});
	$('p').each(function () {
		$(this).css('margin-bottom', '0');
		$(this).css('margin-top', '0');
		$(this).css('text-indent', '0');
	});
}

// 链接在新页面打开
// ---------------------------------
if (isCurPage('231016-Links')
    || isCurPage('210814-dynamic_programming')
   ) {
    var a_elements = $("a");
    a_elements.not("#text-table-of-contents a").each(function () {
        $(this).attr({rel:"noopener", target: "_blank"});
    })
}

// 卡片页面
// ---------------------------------
if (isCurPage('231018-wiki')
	|| isCurPage('231009-history')
    || isCurPage('231105-neovim')
   ) {
	$('.outline-2').each(function () {
		$(this).addClass('js-card');
	});
}
