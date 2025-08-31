

import Card, {type CardProps} from "./Card";

export default function MainContext() {
    const cardData: CardProps[] = [
        {title: 'Dashboard Stats', content: 'view your analytics and metrics here.'},
        {title: 'Recent activity', content: 'check your latest actions and updates.'},
        {title: 'Settings', content: 'customize your experince and perferences.'},
    ];
    return (
        <main className={`p-6 rounded-lg shadow-sm transition-colors`}>
           <div className="max-w-4xl mx-auto">
             <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

            <div className={`p-6 rounded-lg shadow-sm transition-colors`}>
                 <h3 className="text-xl mb-4">Hello, !</h3>
            <p className="mb-6 opacity-75">
                you are logged in and can see this protected content.
                current theme: <strong  className="capitalize"></strong>
            </p>

            </div>

             <div className={`p-6 rounded-lg shadow-sm transition-colors`}>
          <h3 className="text-xl mb-4">Hello !</h3>
          <p className="mb-6 opacity-75">
            You are logged in and can see this protected content Current theme:{" "}
            <strong className="capitalize"></strong>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cardData.map((card, index) => (
              <Card key={index} title={card.title} content={card.content} />
            ))}
          </div>
        </div>

           </div>
        </main>
    )
}