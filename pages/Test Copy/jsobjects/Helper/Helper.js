export default {
	testUnique: async() => {
		const testQuestions = appsmith.store.currentQuestions;		
		const uniqueIds = new Set(testQuestions.map(q => q.questionHash));

console.log(
    "Unique weights:",
    [...new Set(testQuestions.map(q => q.weight))]
);
		
		if (uniqueIds.size == testQuestions.length) {
			await showAlert("Unique "+ uniqueIds.size, "info");
		} else {
			await showAlert("Not unique " + uniqueIds.size, "info");
		} 
	}
}