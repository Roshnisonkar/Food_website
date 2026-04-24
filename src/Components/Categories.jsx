
import CategoryCard from "./CategoryCard";

export default function Categories() {
  const categories = [
    {
      title: "Main Dish",
      items: "86 Dishes",
      image: "/Images/categories/Category1.png",
    },
    {
      title: "Breakfast",
      items: "12 Break Fast",
      image: "/Images/categories/Category2.png",
    },
    {
      title: "Dessert",
      items: "48 Dessert",
      image: "/Images/categories/Category3.png",
    },
    {
      title: "Browse All",
      items: "255 Items",
      image: "/Images/categories/Category4.png",
    },
  ];

  return (
    <section id="menu" className="py-16 bg-white">
      <div className="container-max px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-red-400 font-semibold uppercase tracking-wider">
            Customer Favorites
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Popular Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item, index) => (
            <CategoryCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}