import { Component } from '@angular/core';

interface Plato {
  nombre: string;
  descripcion: string;
  precio: number;
  tag?: string;
  alergenos?: string;
}

interface Categoria {
  id: string;
  titulo: string;
  icon: string;
  platos: Plato[];
}

@Component({
  selector: 'app-menu-carta',
  templateUrl: './menu-carta.component.html',
  styleUrls: ['./menu-carta.component.scss']
})
export class MenuCartaComponent {
  categoriaActiva = 'entrantes';

  categorias: Categoria[] = [
    {
      id: 'entrantes',
      titulo: 'Entrantes',
      icon: '🥗',
      platos: [
        { nombre: 'Tartar de atún rojo con aguacate y soja', descripcion: 'Atún de almadraba, aguacate, pepino, tobiko y emulsión de soja y jengibre.', precio: 24, tag: 'Signature', alergenos: 'Gluten, Soja, Pescado' },
        { nombre: 'Gazpacho de tomate asado con burrata', descripcion: 'Tomate ecológico asado en brasa, burrata cremosa y aceite de albahaca.', precio: 16, alergenos: 'Lácteos' },
        { nombre: 'Croquetas de jamón ibérico 5J', descripcion: 'Bechamel ahumada, jamón ibérico de bellota y pan rallado crujiente. (4 uds)', precio: 18, alergenos: 'Gluten, Lácteos, Huevo' },
        { nombre: 'Ostras Gillardeau N°3 (3 uds)', descripcion: 'Ostras finas de Bretaña con vinagreta de chalota, limón y tabasco.', precio: 22, alergenos: 'Moluscos' },
        { nombre: 'Carpaccio de vieira con trufa negra', descripcion: 'Vieira gallega, trufa melanosporum, aceite de trufa y escamas de sal Maldon.', precio: 28, tag: 'Temporada' }
      ]
    },
    {
      id: 'principales',
      titulo: 'Principales',
      icon: '🥩',
      platos: [
        { nombre: 'Lubina salvaje a la brasa', descripcion: 'Lubina del Mediterráneo, mantequilla noisette, alcaparras, limón y hierba fresca.', precio: 38, alergenos: 'Pescado, Lácteos' },
        { nombre: 'Solomillo de wagyu A5 con setas de temporada', descripcion: 'Wagyu japonés, crema de patata trufada, setas salteadas y jugo de carne.', precio: 68, tag: 'Premium', alergenos: 'Lácteos' },
        { nombre: 'Pulpo a la brasa con pimentón ahumado', descripcion: 'Pulpo de costa, puré de patata, aceite de pimentón de la Vera y cebollino.', precio: 34, alergenos: 'Moluscos, Lácteos' },
        { nombre: 'Risotto de setas y parmesano', descripcion: 'Arroz carnaroli, mezcla de boletus y shiitake, parmesano 36 meses y aceite de trufa.', precio: 26, alergenos: 'Gluten, Lácteos' },
        { nombre: 'Presa ibérica con bimi y romesco', descripcion: 'Presa ibérica de bellota, broccolini a la plancha y salsa romesco tradicional.', precio: 32 }
      ]
    },
    {
      id: 'postres',
      titulo: 'Postres',
      icon: '🍮',
      platos: [
        { nombre: 'Tarta de queso vasca con mermelada de frutos rojos', descripcion: 'Nuestra versión del clásico. Textura cremosa y bordes acaramelados.', precio: 12, tag: 'Clásico', alergenos: 'Lácteos, Gluten, Huevo' },
        { nombre: 'Coulant de chocolate negro 72%', descripcion: 'Coulant crocante, interior fundente de Valrhona, helado de vainilla bourbon.', precio: 14, alergenos: 'Gluten, Lácteos, Huevo' },
        { nombre: 'Mango con sorbete de yuzu y espuma de coco', descripcion: 'Mango Alfonso, sorbete de yuzu, espuma de leche de coco y sal de kaffir.', precio: 13, alergenos: 'Lácteos' },
        { nombre: 'Selección de quesos artesanos', descripcion: 'Tabla de 5 quesos españoles y franceses con membrillo, nueces y miel de trufa.', precio: 20, alergenos: 'Lácteos, Frutos secos' }
      ]
    },
    {
      id: 'vinos',
      titulo: 'Vinos',
      icon: '🍷',
      platos: [
        { nombre: 'Copa Albariño O Rosal', descripcion: 'Rías Baixas, Galicia. Fresco, cítrico y mineral. Ideal con pescados y mariscos.', precio: 9 },
        { nombre: 'Copa Rioja Tempranillo Reserva', descripcion: 'Rioja Alta. Taninos sedosos, notas de cereza, vainilla y especias.', precio: 12, tag: 'Recomendado' },
        { nombre: 'Copa Cava Brut Nature', descripcion: 'Penedès. Burbuja fina, brioche, manzana verde y cierta mineralidad.', precio: 10 },
        { nombre: 'Maridaje completo (6 copas)', descripcion: 'Selección del sumiller para acompañar cada pase del menú degustación.', precio: 45, tag: 'Experiencia' }
      ]
    }
  ];

  get categoriaActivaData(): Categoria {
    return this.categorias.find(c => c.id === this.categoriaActiva) || this.categorias[0];
  }

  setCategoria(id: string) { this.categoriaActiva = id; }
}
