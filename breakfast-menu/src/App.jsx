import './App.css'

const menuItems = [
  {
    name: 'Sunrise Veg Wrap',
    prepHeadline: 'Preparation time · 20 mins',
    serves: 'Serves 2 hungry early birds',
    prepDetail: 'Ready in 20 mins including toast & fillings',
    combo: 'Pairs best with ginger chai & citrus shots',
    chef: 'Chef Kavya Narang',
    image:
      'https://images.unsplash.com/photo-1506089676908-3592f7389d4d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Berry Oat Jar',
    prepHeadline: 'Preparation time · 10 mins',
    serves: 'Serves 1 with seconds to spare',
    prepDetail: 'Overnight oats finished with 5-min assemble',
    combo: 'Layer with nut crumble & cold brew',
    chef: 'Chef Mira Sethi',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Mediterranean Plate',
    prepHeadline: 'Preparation time · 25 mins',
    serves: 'Serves 3 for a sharing brunch',
    prepDetail: 'Warm pita, hummus, za’atar roast veg in 25 mins',
    combo: 'Enjoy with mint lemonade & olives',
    chef: 'Chef Omar Qureshi',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Almond Pancake Stack',
    prepHeadline: 'Preparation time · 30 mins',
    serves: 'Serves 4 fluffy-stack fans',
    prepDetail: 'Batter, flip, drizzle within half an hour',
    combo: 'Top with maple yogurt & latte',
    chef: 'Chef Eliza Menon',
    image:
      'https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Savory Millet Bowl',
    prepHeadline: 'Preparation time · 18 mins',
    serves: 'Serves 2 wellness seekers',
    prepDetail: 'Millet pilaf, sauté greens & seeds in under 20',
    combo: 'Serve with kokum cooler & sprouts',
    chef: 'Chef Dev Khanna',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Smoked Salmon Toast',
    prepHeadline: 'Preparation time · 15 mins',
    serves: 'Serves 2 with lavish toppings',
    prepDetail: 'Toast, dill cream, salmon ribbons in 15 mins',
    combo: 'Sip with sparkling kombucha',
    chef: 'Chef Ingrid Paul',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Tuscan Egg Skillet',
    prepHeadline: 'Preparation time · 22 mins',
    serves: 'Serves 3 skillet sharers',
    prepDetail: 'Farm eggs, cherry tomatoes & basil in 22 mins',
    combo: 'Pour with rosemary focaccia & espresso',
    chef: 'Chef Luca Bianchi',
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Tropical Chia Parfait',
    prepHeadline: 'Preparation time · 12 mins',
    serves: 'Serves 2 parfait lovers',
    prepDetail: 'Chia layers & grilled pineapple finish in 12',
    combo: 'Match with coconut water & mint',
    chef: 'Chef Rina Kapoor',
    image:
      'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80',
  },
]

function App() {
  return (
    <main className="menu-wrapper">
      <section className="menu-card">
        <header className="menu-header">
          <p className="menu-eyebrow">Breakfast delights</p>
          <h1>Menu Card</h1>
          <p className="menu-subtitle">
            Eight chef-crafted plates with ready-to-serve details so you can
            build a vibrant spread before the sun is up.
          </p>
        </header>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <article className="dish-card" key={item.name}>
              <div className="dish-head">
                <div>
                  <h2>{item.name}</h2>
                  <p className="prep-label">{item.prepHeadline}</p>
                </div>
                <img src={item.image} alt={`Serving of ${item.name}`} />
              </div>
              <div className="dish-body">
                <p>{item.serves}</p>
                <p>{item.prepDetail}</p>
                <p>{item.combo}</p>
              </div>
              <footer className="dish-footer">
                <span className="chef-label">Chef</span>
                <span className="chef-name">{item.chef}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
