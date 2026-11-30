import { t } from '../i18n.js';
import { renderDetailPage, card, bindCards } from '../components/detail-page.js';

const PLACES = [
    {
        id: 'eat-orto-doidu',
        cardImg: 'images/орто дойду1.webp',
        nameKey: 'eat_orto_doidu',
        descKey: 'eat_orto_doidu_desc',
        gallery: {
            main: 'images/орто дойду1.webp',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_orto_doidu_desc' },
            { title: `eat_address_label`, content: 'eat_orto_doidu_address' },
            { title: 'eat_hours', content: 'eat_orto_doidu_hours' },
            { title: 'eat_contacts', content: 'eat_orto_doidu_contacts' },
            { title: 'eat_cuisine', content: 'eat_orto_doidu_kitchen' }
        ]
    },
    {
        id: 'eat-tekhtur',
        cardImg: 'images/техтюр.webp',
        nameKey: 'eat_tekhtur',
        descKey: 'eat_tekhtur_desc',
        gallery: {
            main: 'images/техтюр.webp',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_tekhtur_desc' },
            { title: `eat_address_label`, content: 'eat_tekhtur_address' },
            { title: 'eat_hours', content: 'eat_tekhtur_hours' },
            { title: 'eat_contacts', content: 'eat_tekhtur_contacts' },
            { title: 'eat_cuisine', content: 'eat_tekhtur_kitchen' }
        ]
    },
    {
        id: 'eat-express',
        cardImg: 'images/экспресс.png',
        nameKey: 'eat_express',
        descKey: 'eat_express_desc',
        gallery: {
            main: 'images/экспресс.png',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_express_desc' },
            { title: `eat_address_label`, content: 'eat_express_address' },
            { title: 'eat_hours', content: 'eat_express_hours' },
            { title: 'eat_contacts', content: 'eat_express_contacts' },
            { title: 'eat_cuisine', content: 'eat_express_kitchen' }
        ]
    },
    {
        id: 'eat-kytyl',
        cardImg: 'images/кытыл.png',
        nameKey: 'eat_kytyl',
        descKey: 'eat_kytyl_desc',
        gallery: {
            main: 'images/кытыл.png',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_kytyl_desc' },
            { title: `eat_address_label`, content: 'eat_kytyl_address' },
            { title: 'eat_contacts', content: 'eat_kytyl_contacts' },
            { title: 'eat_cuisine', content: 'eat_kytyl_kitchen' }
        ]
    },
    {
        id: 'eat-mechta',
        cardImg: 'images/мечта.jfif',
        nameKey: 'eat_mechta',
        descKey: 'eat_mechta_desc',
        gallery: {
            main: 'images/мечта.jfif',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_mechta_desc' },
            { title: `eat_address_label`, content: 'eat_mechta_address' },
            { title: 'eat_contacts', content: 'eat_mechta_contacts' },
            { title: 'eat_cuisine', content: 'eat_mechta_kitchen' }
        ]
    },
    {
        id: 'eat-erkeeni',
        cardImg: 'images/orig.jpg',
        nameKey: 'eat_erkeeni',
        descKey: 'eat_erkeeni_desc',
        gallery: {
            main: 'images/orig.jpg',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_erkeeni_desc' },
            { title: `eat_address_label`, content: 'eat_erkeeni_address' },
            { title: 'eat_contacts', content: 'eat_erkeeni_contacts' },
            { title: 'eat_cuisine', content: 'eat_erkeeni_kitchen' }
        ]
    },
    {
        id: 'eat-lena_pillars',
        cardImg: 'images/ленские столбы1.jfif',
        nameKey: 'eat_lena_pillars',
        descKey: 'eat_lena_pillars_desc',
        gallery: {
            main: 'images/ленские столбы1.jfif',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_lena_pillars_desc_full' },
            { title: `eat_address_label`, content: 'eat_lena_pillars_address' },
            { title: 'eat_contacts', content: 'eat_lena_pillars_contacts' },
            { title: 'eat_cuisine', content: 'eat_lena_pillars_kitchen' }
        ]
    },
    {
        id: 'eat-nookat',
        cardImg: 'images/ноокат.png',
        nameKey: 'eat_nookat',
        descKey: 'eat_nookat_desc',
        gallery: {
            main: 'images/ноокат.png',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_nookat_desc' },
            { title: `eat_address_label`, content: 'eat_nookat_address' },
            { title: 'eat_hours', content: 'eat_nookat_hours' },
            { title: 'eat_contacts', content: 'eat_nookat_contacts' },
            { title: 'eat_cuisine', content: 'eat_nookat_kitchen' }
        ]
    },
    {
        id: 'eat-naraada',
        cardImg: 'images/нараада2.webp',
        nameKey: 'eat_narada',
        descKey: 'eat_narada_desc',
        gallery: {
            main: 'images/нараада2.webp',
            thumbs: []
        },
        blocks: [
            { title: `eat_desc_label`, content: 'eat_narada_desc_full' },
            { title: `eat_address_label`, content: 'eat_narada_address' },
            { title: 'eat_hours', content: 'eat_narada_hours' },
            { title: 'eat_contacts', content: 'eat_narada_contacts' },
            { title: 'eat_cuisine', content: 'eat_narada_kitchen' }
        ]
    },
];

export function renderEatPage() {
    const cards = PLACES.map(item =>
        card({
            id: item.id,
            img: item.cardImg,
            name: t(item.nameKey),
            desc: t(item.descKey),
        })
    ).join('');

    document.getElementById('main-content').innerHTML = `
        <div class="page-container">
            <h1 class="page-title">${t('eat_title')}</h1>
            <p class="page-description">${t('eat_subtitle')}</p>
            <div class="cards-grid">${cards}</div>
        </div>`;

    bindCards();
}

export function renderEatDetail(id) {
    const item = PLACES.find(p => p.id === id);
    if (!item) return;

    renderDetailPage({
        title: t(item.nameKey),
        mainImg: item.gallery.main,
        thumbs: item.gallery.thumbs,
        blocks: item.blocks,
        backTo: 'eat',
        backLabelKey: 'back_to_eat'
    });
}
