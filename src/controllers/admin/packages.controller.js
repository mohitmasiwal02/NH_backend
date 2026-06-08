const { validationResult } = require('express-validator');
const prisma = require('../../config/prisma');

const createPackage = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { title, description, person, allowedPhotos } = req.body;

  try {
    const pkg = await prisma.package.create({
      data: { title, description, person, allowedPhotos },
    });
    return res.status(201).json({ message: 'Package created', data: pkg });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const getPackages = async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const where = status ? { status: status.toUpperCase() } : {};

  try {
    const [packages, total] = await prisma.$transaction([
      prisma.package.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { createdAt: 'desc' },
      }),
      prisma.package.count({ where }),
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

const getPackageById = async (req, res) => {
  const { id } = req.params;

  try {
    const pkg = await prisma.package.findUnique({ where: { id: parseInt(id) } });
    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    return res.json({ data: pkg });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const updatePackage = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { id } = req.params;
  const { title, description, person, allowedPhotos, status } = req.body;

  try {
    const existing = await prisma.package.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ message: 'Package not found' });

    const updated = await prisma.package.update({
      where: { id: parseInt(id) },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(person !== undefined && { person }),
        ...(allowedPhotos !== undefined && { allowedPhotos }),
        ...(status !== undefined && { status: status.toUpperCase() }),
      },
    });

    return res.json({ message: 'Package updated', data: updated });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status || !['ACTIVE', 'INACTIVE'].includes(status.toUpperCase())) {
    return res.status(422).json({ message: 'Status must be ACTIVE or INACTIVE' });
  }

  try {
    const existing = await prisma.package.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ message: 'Package not found' });

    const updated = await prisma.package.update({
      where: { id: parseInt(id) },
      data: { status: status.toUpperCase() },
    });

    return res.json({ message: 'Status updated', data: updated });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createPackage, getPackages, getPackageById, updatePackage, updateStatus };
