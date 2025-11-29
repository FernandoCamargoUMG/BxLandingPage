import { motion } from 'motion/react';
import { ShoppingBag, Gamepad2, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const infoItems = [
	{
		icon: AlertCircle,
		title: 'Conducta',
		description: 'No toleramos cualquier conducta tóxica o con fines de estafa.',
		color: 'from-blue-500 to-blue-600',
	},
	{
		icon: ShoppingBag,
		title: 'Ventas',
		description: 'El grupo de facebook y deckbox son los únicos lugares para ventas.',
		color: 'from-yellow-400 to-yellow-500',
	},
	{
		icon: Gamepad2,
		title: 'Dinámica de juego',
		description: 'Para cada torneo se realizan encuestas para que la comunidad decida que estadio y formato de juego se usará.',
		color: 'from-red-500 to-red-600',
	},
];

export function CommunityInfo() {
	const [isDialogOpen, setIsDialogOpen] = useState(false);

	return (
		<div className="relative py-20 overflow-hidden">
			{/* Background gradient */}
			<div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black"></div>

			<div className="relative container mx-auto px-4">
				{/* Section Header */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center mb-12"
				>
					<h2 className="text-4xl md:text-5xl text-white uppercase mb-3">
						Información para la comunidad
					</h2>
					<p className="text-yellow-400 uppercase tracking-widest">
						Guía rápida y resumida
					</p>
				</motion.div>

				{/* Info Cards */}
				<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
					{infoItems.map((item, index) => (
						<motion.div
							key={item.title}
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: index * 0.2 }}
							className="group"
						>
							<div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 hover:border-yellow-400/50 transition-all duration-300">
								{/* Icon Container */}
								<div className="flex items-center gap-4 mb-6">
									<div
										className={`p-4 rounded-xl bg-gradient-to-br ${item.color}`}
									>
										<item.icon className="w-8 h-8 text-white" />
									</div>
									<h3 className="text-2xl text-white uppercase">
										{item.title}
									</h3>
								</div>

								{/* Description */}
								<p className="text-gray-300 leading-relaxed">
									{item.description}
								</p>

								{/* Decorative line */}
								<div
									className={`mt-6 h-1 w-16 bg-gradient-to-r ${item.color} rounded-full`}
								></div>
							</div>
						</motion.div>
					))}
				</div>

				{/* Additional CTA */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.8 }}
					className="text-center mt-16"
				>
					<button
						onClick={() => setIsDialogOpen(true)}
						className="px-10 py-4 text-white font-bold uppercase tracking-wider rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-[#39FF14]/50"
						style={{ 
							background: 'linear-gradient(90deg, #1e3a8a, #2563eb)', 
							boxShadow: '0px 4px 10px rgba(37, 99, 235, 0.5)',
						}}
					>
						Toca aquí para mostrar información importante
					</button>
				</motion.div>

				{/* Modal Dialog */}
				{isDialogOpen && (
					<div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
						<div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl w-[85%] max-w-lg border border-blue-500">
							{/* Modal Header */}
							<div className="bg-blue-600 text-white text-2xl font-bold p-6 rounded-t-3xl flex justify-between items-center tracking-wide">
								<span className="text-center w-full">Sitio En Construcción</span>
							</div>

							{/* Modal Content */}
							<div className="p-8 text-gray-300 font-sans tracking-normal leading-relaxed">
								<p className="mb-6 text-lg">
									Este sitio pertenece a la comunidad de los Bladers Guatemala, aquí próximamente podrás encontrar las reglas de juego oficiales, información relevante sobre torneos y eventos, así como lugares recomendados para comprar tus Beyblades. 
                  Estamos trabajando para brindarles la mejor experiencia posible. Agradecemos su apoyo y hacía nosotros mientras seguimos construyendo este espacio para todos los entusiastas de Beyblade en Guatemala.
								</p>
							</div>

							{/* Modal Footer */}
							<div className="flex justify-center gap-4 p-6 border-t border-gray-700">
								<button
									onClick={() => setIsDialogOpen(false)}
									className="px-8 py-3 text-white font-bold uppercase tracking-wider rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-[#39FF14]/50"
									style={{ 
										background: 'linear-gradient(90deg, #1e3a8a, #2563eb)', 
										boxShadow: '0px 4px 10px rgba(37, 99, 235, 0.5)',
									}}
								>
									Aceptar
								</button>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
