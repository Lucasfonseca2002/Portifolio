"""
Script de Otimização de Imagens
Portfólio Lucas Fonseca - Engenheiro de Dados

Converte e otimiza imagens JPG/PNG para WebP com múltiplas resoluções
para uso responsivo no portfólio.

Requisitos:
    pip install Pillow

Uso:
    python optimize-images.py
"""

import os
from pathlib import Path
from PIL import Image
import sys

ASSETS_PATH = Path("assets/images")
OUTPUT_PATH = Path("assets/images/optimized")
QUALITY = 85

SIZES = {
    "thumbnail": 300,
    "medium": 800,
    "large": 1200,
}

SUPPORTED_FORMATS = {".jpg", ".jpeg", ".png"}

def create_output_structure(input_path):
    """Cria a estrutura de pastas no diretório de saída"""
    relative_path = input_path.relative_to(ASSETS_PATH)
    output_dir = OUTPUT_PATH / relative_path.parent
    output_dir.mkdir(parents=True, exist_ok=True)
    return output_dir

def get_file_size_mb(filepath):
    """Retorna o tamanho do arquivo em MB"""
    return os.path.getsize(filepath) / (1024 * 1024)

def optimize_image(input_path):
    """
    Otimiza uma imagem:
    - Converte para WebP
    - Gera versões em múltiplos tamanhos
    - Preserva aspect ratio
    - Mantém backup do original
    """
    try:
        output_dir = create_output_structure(input_path)
        img = Image.open(input_path)
        
        if img.mode in ("RGBA", "LA", "P"):
            img = img.convert("RGB")
        
        original_size = get_file_size_mb(input_path)
        base_name = input_path.stem
        
        sizes_info = []
        
        backup_path = output_dir / f"{base_name}{input_path.suffix}"
        img.save(backup_path, quality=95)
        
        full_webp_path = output_dir / f"{base_name}.webp"
        img.save(full_webp_path, "WebP", quality=QUALITY, method=6)
        full_webp_size = get_file_size_mb(full_webp_path)
        sizes_info.append(f"  Original ({img.width}x{img.height}): {full_webp_size:.2f} MB")
        
        for size_name, width in SIZES.items():
            if img.width > width:
                aspect_ratio = img.height / img.width
                new_height = int(width * aspect_ratio)
                resized_img = img.resize((width, new_height), Image.Resampling.LANCZOS)
                
                output_path = output_dir / f"{base_name}-{width}w.webp"
                resized_img.save(output_path, "WebP", quality=QUALITY, method=6)
                
                resized_size = get_file_size_mb(output_path)
                sizes_info.append(f"  {size_name.capitalize()} ({width}x{new_height}): {resized_size:.2f} MB")
        
        print(f"✅ {input_path.name}")
        print(f"  Original: {original_size:.2f} MB → WebP: {full_webp_size:.2f} MB")
        print(f"  Economia: {((original_size - full_webp_size) / original_size * 100):.1f}%")
        for size_info in sizes_info:
            print(size_info)
        print()
        
        return original_size, full_webp_size
        
    except Exception as e:
        print(f"❌ Erro ao processar {input_path.name}: {str(e)}")
        return 0, 0

def find_images(directory):
    """Encontra todas as imagens suportadas no diretório"""
    images = []
    for ext in SUPPORTED_FORMATS:
        images.extend(directory.rglob(f"*{ext}"))
    return sorted(images)

def main():
    """Função principal"""
    print("=" * 60)
    print("OTIMIZADOR DE IMAGENS - Portfólio Lucas Fonseca")
    print("=" * 60)
    print()
    
    if not ASSETS_PATH.exists():
        print(f"❌ Erro: Diretório {ASSETS_PATH} não encontrado!")
        print(f"   Execute o script a partir do diretório raiz do projeto.")
        sys.exit(1)
    
    OUTPUT_PATH.mkdir(parents=True, exist_ok=True)
    
    images = find_images(ASSETS_PATH)
    
    images = [img for img in images if "optimized" not in str(img)]
    
    if not images:
        print(f"⚠️  Nenhuma imagem encontrada em {ASSETS_PATH}")
        sys.exit(0)
    
    print(f"📁 Diretório de entrada: {ASSETS_PATH}")
    print(f"📁 Diretório de saída: {OUTPUT_PATH}")
    print(f"🖼️  Imagens encontradas: {len(images)}")
    print(f"⚙️  Qualidade WebP: {QUALITY}%")
    print(f"📐 Tamanhos: {', '.join([f'{k}={v}px' for k, v in SIZES.items()])}")
    print()
    print("-" * 60)
    print()
    
    total_original = 0
    total_optimized = 0
    
    for i, image_path in enumerate(images, 1):
        print(f"[{i}/{len(images)}]")
        orig_size, opt_size = optimize_image(image_path)
        total_original += orig_size
        total_optimized += opt_size
    
    print("=" * 60)
    print("RESUMO DA OTIMIZAÇÃO")
    print("=" * 60)
    print(f"📊 Imagens processadas: {len(images)}")
    print(f"💾 Tamanho original total: {total_original:.2f} MB")
    print(f"💾 Tamanho otimizado total: {total_optimized:.2f} MB")
    print(f"💰 Economia total: {total_original - total_optimized:.2f} MB ({((total_original - total_optimized) / total_original * 100):.1f}%)")
    print()
    print(f"✨ Arquivos salvos em: {OUTPUT_PATH}")
    print()

if __name__ == "__main__":
    main()
