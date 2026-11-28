import { t } from '../i18n.js';
import { initSlider } from '../components/slider.js';

export function renderPokrovskPage() {
    const html = `
        <div class="page-container">
            <h1 class="page-title">${t('pokrovsk_title')}</h1>

            <div class="slider-container">
                <div class="slider" id="slider">
                    <div class="slide active"><img src="images/покровск1.jpg"></div>
                    <div class="slide"><img src="images/покровск стелла.jpg"></div>
                    <div class="slide"><img src="images/покровск 2.jpg"></div>
                    <div class="slide"><img src="images/покровск 3.webp"></div>
                    <div class="slide"><img src="images/изветные личности покровск.jpeg"></div>
                    <div class="slide"><img src="images/покровск 4.webp"></div>
                    <div class="slide"><img src="images/покровск 5.jpeg"></div>
                    <div class="slide"><img src="images/покровск 6.jpg"></div>
                </div>
                <button class="slider-btn prev">❮</button>
                <button class="slider-btn next">❯</button>
                <div class="slider-dots" id="sliderDots">
                    <span class="dot active"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                </div>
        </div>

            <div class="info-block">
                <h3>${t('pokrovsk_geo_title')}</h3>
                <p>${t('pokrovsk_geo_text')}</p>
            </div>

            <div class="info-block">
                <h3>${t('pokrovsk_history_title')}</h3>
                <p>${t('pokrovsk_history_text')}</p>
            </div>

            <div class="info-block">
                <h3>${t('pokrovsk_sights_title')}</h3>
                <p>${t('pokrovsk_sights_text')}</p>
            </div>

            <div class="info-block">
                <h3>${t('pokrovsk_transport_title')}</h3>
                <p>${t('pokrovsk_transport_text')}</p>
            </div>

            <div class="info-block">
                <h3>${t('pokrovsk_events_title')}</h3>
                <p>${t('pokrovsk_events_text')}</p>
            </div>

        </div>
    `;
    document.getElementById('main-content').innerHTML = html;
    initSlider();
}