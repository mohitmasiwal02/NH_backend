const prisma = require('../../config/prisma');

const getActivePackages = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  try {
    const [packages, total] = await prisma.$transaction([
      prisma.package.findMany({
        where: { status: 'ACTIVE' },
        skip,
        take: parseInt(limit),
        orderBy: { createdAt: 'desc' },
        select: { id: true, title: true, description: true, person: true, allowedPhotos: true },
      }),
      prisma.package.count({ where: { status: 'ACTIVE' } }),
    ]);

    return res.json({
      data: packages,
      meta: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const getActivePackageById = async (req, res) => {
  const { id } = req.params;

  try {
    const pkg = await prisma.package.findFirst({
      where: { id: parseInt(id), status: 'ACTIVE' },
      select: { id: true, title: true, description: true, person: true, allowedPhotos: true },
    });

    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    return res.json({ data: pkg });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getActivePackages, getActivePackageById };
