export const getChickenHierarchy = (chicken: any, genealogy: any[]) => {
  if (!chicken) {
    return null;
  }
  const data = {
    ...chicken,
    children: [],
  };

  const materialChickenA = genealogy.find((entry) => entry.id === chicken.materialChickenId1);
  const materialChickenB = genealogy.find(((entry) => entry.id === chicken.materialChickenId2));

  if (materialChickenA) {
    data.children.push(getChickenHierarchy(materialChickenA, genealogy));
  }

  if (materialChickenB) {
    data.children.push(getChickenHierarchy(materialChickenB, genealogy));
  }

  return data;
};
