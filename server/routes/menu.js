const express = require('express');
const router = express.Router();

const menuItems = [
  { id: 1, category: 'main', name_ka: 'ხინკალი', name_en: 'Khinkali', name_ru: 'Хинкали', price: 28, desc_ka: 'ხელნაკეთი, ბულიონში', desc_en: 'Handmade, in broth', desc_ru: 'Ручной работы, в бульоне' },
  { id: 2, category: 'main', name_ka: 'ჩაქაფული', name_en: 'Chakapuli', name_ru: 'Чакапули', price: 52, desc_ka: 'ბატკნის ხორცი ტარხუნით', desc_en: 'Lamb with tarragon', desc_ru: 'Ягнёнок с эстрагоном' },
  { id: 3, category: 'main', name_ka: 'მწვადი', name_en: 'Mtsvadi', name_ru: 'Мцвади', price: 68, desc_ka: 'ნახშირზე შემწვარი', desc_en: 'Grilled on charcoal', desc_ru: 'На углях' },
  { id: 4, category: 'starter', name_ka: 'პხალი', name_en: 'Pkhali', name_ru: 'Пхали', price: 18, desc_ka: 'სხვადასხვა სახის', desc_en: 'Assorted', desc_ru: 'Ассорти' },
  { id: 5, category: 'starter', name_ka: 'აჭარული ხაჭაპური', name_en: 'Adjarian Khachapuri', name_ru: 'Аджарский хачапури', price: 22, desc_ka: 'სულგუნი, კარაქი, კვერცხი', desc_en: 'Sulguni, butter, egg', desc_ru: 'Сулугуни, масло, яйцо' },
  { id: 6, category: 'wine', name_ka: 'რქაწითელი', name_en: 'Rkatsiteli', name_ru: 'Ркацители', price: 35, desc_ka: 'კახური, ამბერ', desc_en: 'Kakheti, amber', desc_ru: 'Кахетия, янтарное' },
  { id: 7, category: 'wine', name_ka: 'საფერავი', name_en: 'Saperavi', name_ru: 'Саперави', price: 40, desc_ka: 'მუქი, ტანინიანი', desc_en: 'Dark, tannic', desc_ru: 'Тёмное, танинное' },
  { id: 8, category: 'dessert', name_ka: 'ჩურჩხელა', name_en: 'Churchkhela', name_ru: 'Чурчхела', price: 12, desc_ka: 'თხილი, ყურძნის წვენი', desc_en: 'Nuts, grape juice', desc_ru: 'Орехи, виноградный сок' },
];

// GET /api/menu
router.get('/', (req, res) => {
  const { category } = req.query;
  if (category) {
    return res.json(menuItems.filter(item => item.category === category));
  }
  res.json(menuItems);
});

// GET /api/menu/:id
router.get('/:id', (req, res) => {
  const item = menuItems.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'კერძი ვერ მოიძებნა' });
  res.json(item);
});

module.exports = router;