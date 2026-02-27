type TitleProps = {
	children: React.ReactNode;
};

export default function Title({ children }: TitleProps) {
	return (
		<h1 className="text-3xl text-center font-bold mt-8 mb-8">
            {children}
        </h1>
	);
}
